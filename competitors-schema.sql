-- Competitors table for programmatic pages
create table public.competitors (
    id uuid primary key default gen_random_uuid(),
    name text unique not null,
    slug text unique not null,
    website_url text,
    description text,
    logo_url text,
    pricing_starts_at numeric,
    pricing_currency text default 'USD',
    features jsonb,
    pros text[],
    cons text[],
    best_for text,
    rating numeric,
    review_count integer,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- RLS
alter table public.competitors enable row level security;

create policy "Competitors are viewable by everyone"
on public.competitors for select
using (true);

create policy "Only admins can manage competitors"
on public.competitors for all
using (auth.uid() in (
    select id from auth.users where email = 'admin@mynextblog.com'
));

-- Indexes
create index competitors_slug_idx on public.competitors(slug);
create index competitors_name_idx on public.competitors(name);

-- Insert initial competitors (your SEO blueprint targets these)
insert into public.competitors (name, slug, website_url, description, pricing_starts_at, best_for, rating, review_count) values
('Jasper AI', 'jasper', 'https://jasper.ai', 'AI content generation platform focused on marketing copy and long-form content', 49, 'Marketing teams and agencies', 4.7, 2500),
('Copy.ai', 'copyai', 'https://copy.ai', 'AI writing assistant for marketing and sales content', 49, 'Sales teams and marketers', 4.5, 1800),
('Writesonic', 'writesonic', 'https://writesonic.com', 'AI writing platform with SEO tools and chatbot integration', 19, 'Content marketers and SEO professionals', 4.6, 1500),
('Rytr', 'rytr', 'https://rytr.me', 'Budget-friendly AI writing assistant', 9, 'Freelancers and solopreneurs', 4.3, 1200),
('ContentBot', 'contentbot', 'https://contentbot.ai', 'AI content automation with blog scheduling', 19, 'Bloggers and content creators', 4.4, 800),
('Frase', 'frase', 'https://frase.io', 'SEO content optimization and AI writing', 45, 'SEO agencies and content teams', 4.6, 900),
('Scalenut', 'scalenut', 'https://scalenut.com', 'AI-powered SEO and content marketing platform', 39, 'Content marketers', 4.5, 700),
('Article Forge', 'article-forge', 'https://articleforge.com', 'Automated article generation', 27, 'Affiliate marketers', 3.9, 600);
