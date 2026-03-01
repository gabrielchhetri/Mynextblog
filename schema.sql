-- Users & Authentication (handled by Supabase Auth)
-- Extended with custom user metadata

-- User Profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'basic', 'pro', 'enterprise')),
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'expired')),
  subscription_start TIMESTAMPTZ,
  subscription_end TIMESTAMPTZ,
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage Tracking (Monthly Limits & Credits)
CREATE TABLE usage_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  period_start TIMESTAMPTZ NOT NULL,
  period_end TIMESTAMPTZ NOT NULL,
  
  -- V2: Credit System
  credits_used INTEGER DEFAULT 0,
  credits_limit INTEGER DEFAULT 10, -- Free: 10, Basic: 200, Pro: 600, Agency: 5000
  
  -- Legacy counters (kept for detailed analytics if needed)
  posts_generated INTEGER DEFAULT 0,
  images_generated INTEGER DEFAULT 0,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, period_start)
);

-- Blog Drafts (Master Document)
CREATE TABLE drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  topic TEXT,
  research_data JSONB, -- Gemini research results
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'generating', 'editing', 'published', 'failed')),
  target_platform TEXT, -- 'wordpress', 'medium', 'ghost', etc.
  platform_post_id TEXT, -- ID from external platform
  metadata JSONB DEFAULT '{}', -- SEO tags, categories, etc.
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Content Blocks (Block-Based Structure)
CREATE TABLE content_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES drafts(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL CHECK (block_type IN ('heading', 'paragraph', 'image', 'list', 'quote', 'code')),
  position INTEGER NOT NULL, -- Order in document
  content JSONB NOT NULL, -- Block-specific data
  /* Example content structures:
     heading: {"level": 2, "text": "Introduction"}
     paragraph: {"text": "Lorem ipsum...", "ai_generated": true}
     image: {"url": "storage_url", "alt": "...", "caption": "...", "prompt": "..."}
     list: {"items": ["item1", "item2"], "ordered": false}
  */
  ai_metadata JSONB, -- Prompt used, model, timestamp
  edited BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Image Storage References
CREATE TABLE generated_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  draft_id UUID REFERENCES drafts(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL, -- Supabase Storage path
  public_url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  model_used TEXT DEFAULT 'flux-schnell',
  generation_metadata JSONB, -- Seeds, params, etc.
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Publishing History
CREATE TABLE publish_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES drafts(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  platform_post_id TEXT,
  published_url TEXT,
  status TEXT CHECK (status IN ('success', 'failed', 'pending')),
  error_message TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for Performance
CREATE INDEX idx_drafts_user_id ON drafts(user_id);
CREATE INDEX idx_drafts_status ON drafts(status);
CREATE INDEX idx_content_blocks_draft_id ON content_blocks(draft_id);
CREATE INDEX idx_content_blocks_position ON content_blocks(draft_id, position);
CREATE INDEX idx_usage_limits_user_period ON usage_limits(user_id, period_start);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_images ENABLE ROW LEVEL SECURITY;

-- Policies (users can only access their own data)
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can manage own drafts" ON drafts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own blocks" ON content_blocks FOR ALL 
USING (EXISTS (SELECT 1 FROM drafts WHERE drafts.id = content_blocks.draft_id AND drafts.user_id = auth.uid()));

-- Functions for usage tracking
CREATE OR REPLACE FUNCTION check_usage_limit(
  p_user_id UUID,
  p_limit_type TEXT
) RETURNS BOOLEAN AS $$
DECLARE
  v_current_usage INTEGER;
  v_limit INTEGER;
  v_period_start TIMESTAMPTZ;
BEGIN
  v_period_start := date_trunc('month', NOW());
  
  SELECT 
    CASE p_limit_type 
      WHEN 'posts' THEN posts_generated
      WHEN 'images' THEN images_generated
      WHEN 'research' THEN research_queries
    END,
    CASE p_limit_type 
      WHEN 'posts' THEN posts_limit
      WHEN 'images' THEN images_limit
      WHEN 'research' THEN research_limit
    END
  INTO v_current_usage, v_limit
  FROM usage_limits
  WHERE user_id = p_user_id AND period_start = v_period_start;
  
  RETURN v_current_usage < v_limit;
END;
$$ LANGUAGE plpgsql;

-- Trigger to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  
  -- Initialize usage limits
  INSERT INTO public.usage_limits (user_id, period_start, period_end, posts_limit, images_limit, research_limit)
  VALUES (
    new.id, 
    date_trunc('month', NOW()), 
    (date_trunc('month', NOW()) + interval '1 month' - interval '1 day'),
    1, 3, 1 -- Free tier defaults
  );
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
