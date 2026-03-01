-- Blog posts table
create table public.blog_posts (
    id uuid primary key default gen_random_uuid(),
    slug text unique not null,
    title text not null,
    excerpt text,
    content jsonb not null,
    featured_image text,
    author_id uuid references auth.users(id) on delete set null,
    category text,
    tags text[],
    meta_title text,
    meta_description text,
    target_keyword text,
    status text default 'draft' check (status in ('draft', 'published', 'scheduled')),
    published_at timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Blog authors table (for E-E-A-T)
create table public.blog_authors (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade,
    name text not null,
    bio text,
    avatar_url text,
    linkedin_url text,
    twitter_url text,
    website_url text,
    expertise text[],
    created_at timestamptz default now()
);

-- RLS
alter table public.blog_posts enable row level security;
alter table public.blog_authors enable row level security;

create policy "Blog posts are viewable by everyone"
on public.blog_posts for select
using (status = 'published');

create policy "Authors can manage own posts"
on public.blog_posts for all
using (auth.uid() = author_id);

create policy "Authors are viewable by everyone"
on public.blog_authors for select
using (true);

-- Indexes
create index blog_posts_slug_idx on public.blog_posts(slug);
create index blog_posts_status_idx on public.blog_posts(status);
create index blog_posts_published_at_idx on public.blog_posts(published_at);
create index blog_posts_category_idx on public.blog_posts(category);
create index blog_posts_author_id_idx on public.blog_posts(author_id);

-- Trigger for updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create trigger update_blog_posts_updated_at
    before update on public.blog_posts
    for each row
    execute function update_updated_at_column();

-- Enable realtime
alter publication supabase_realtime add table public.blog_posts;
