# MyNextBlog — Project Plan

## 1. Project Overview

**MyNextBlog** is an AI-powered SaaS platform that automates blog content creation, research, and multi-platform publishing. Users enter a topic, and the platform researches it, writes a full blog post, generates images, optimizes for SEO, and publishes to their platform — all in minutes.

### Target Audience
- Solo niche site builders
- Professional content creators & bloggers
- Marketing teams & agencies managing client blogs
- Non-technical users who want high-quality blog content without writing

### Value Proposition
- **End-to-end automation**: Research → Write → Image → SEO → Publish in one flow
- **Multi-provider AI**: Best-in-class models for each task (Claude Haiku 4.5 for research, Claude Sonnet 4.6 for writing, FLUX for images without text, Ideogram for images with text)
- **6-platform publishing**: WordPress, Ghost, Medium, Webflow, LinkedIn, Twitter
- **Multilingual**: Native content generation in 6 languages
- **Lifetime deal pricing**: One-time payment, no recurring fees

### Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript strict mode
- **UI**: React 19, Radix UI / shadcn/ui, Tailwind CSS v4
- **Design**: Dark-first theme with glassmorphism, glow effects, CSS custom property system
- **Database**: Supabase (Postgres + RLS + real-time)
- **Auth**: Supabase Auth
- **AI**: Anthropic Claude Haiku 4.5 (research), Claude Sonnet 4.6 (writing), Replicate — FLUX (images), Ideogram v2 (images with text), Google Gemini 2.5 Flash (fallback), Google Imagen 4 (developer asset generation)
- **Payments**: Dodo Payments (LTD + top-ups)
- **Deployment**: Vercel Pro
- **Email**: Resend

---

## 2. Core Features

### 2.1 Content Creation Wizard (5 Steps)

**Step 1 — Topic & Configuration** (`step-1-topic.tsx`)
- Large textarea input with gradient glow effect on focus
- **Smart Suggestions**: AI-powered topic ideas triggered after 5+ characters (500ms debounce) — e.g. "Top 10 {topic} Trends in 2026"
- **Content Type Selector**: 4 types — Blog Post (1,500–3,000w), LinkedIn Post (150–300w), Newsletter (500–1,000w), Product Copy (200–500w)
- **Language Selector**: 6 languages (EN, ES, FR, DE, PT-BR, HI)
- **Advanced Options** (collapsible): tone, audience, keywords, internal links, content length slider
- **Credit Estimator**: Real-time cost preview based on selected options
- URL pre-fill support (`?title=` or `?topic=` params) for Quick Generate & Smart Ideas flows

**Step 2 — AI Research & Generation** (`step-2-research.tsx`)
- Automated multi-stage pipeline with real-time progress bar and live log output:

  **Stage 1: Deep Research** (Claude Haiku 4.5)
  - Crawls only trusted, high-authority sources: Wikipedia, government sites (.gov), academic journals, established news outlets, official documentation, and industry-leading publications
  - Reddit is allowed only for problem-solving content, technical solutions, and community-validated answers — no other social media (no Twitter, Facebook, Instagram, TikTok, etc.)
  - Crawl depth limited to first 2 pages of search results only — never go past page 2
  - Maximum 15 sources per research session — prioritize quality and relevance over quantity
  - Returns structured findings: key facts, statistics, expert quotes, and source citations
  - All sources are collected and automatically appended as a "Sources & References" section at the bottom of the final published blog post, with clickable links to the original pages

  **Stage 2: Structure & Analysis**
  - Builds a proper content architecture before any writing begins:
    - Hook/Introduction → Problem Statement → Core Sections (with logical flow) → Supporting Evidence → Actionable Takeaways → Conclusion with CTA
  - Generates SEO strategy: primary keyword, secondary keywords, LSI terms, heading structure (H1 → H2 → H3 hierarchy)
  - Creates a detailed outline with section-by-section breakdown

  **Stage 3: Drafting** (Claude Sonnet 4.6)
  - Writes following a structured content architecture — never random arrangement:
    - **Opening**: Attention-grabbing hook, context setting, clear thesis
    - **Body**: Logical section progression with smooth transitions, each section building on the previous
    - **Evidence**: Data points, examples, and case studies woven naturally into the narrative
    - **Closing**: Summary of key points, actionable next steps, compelling CTA
  - Human-like tone throughout — conversational, engaging, no robotic phrasing
  - Strictly avoids em dashes (—) — uses commas, periods, colons, or semicolons instead
  - Varies sentence length and structure for natural reading flow
  - Uses active voice, concrete examples, and relatable analogies

  **Stage 4: Image Generation** (FLUX/Ideogram via Replicate)
  - AI first generates a detailed image prompt using relevant keywords extracted from the content:
    - Describes scene composition, color palette, style, mood, and subject matter
    - For images requiring text: includes comprehensive text instructions — exact wording, font style guidance, text placement, size hierarchy, contrast requirements, and readability notes
  - Selects model based on need: FLUX for images without text, Ideogram v2 when text/typography is required
  - Image style matched to blog template and content tone

  **Stage 5: SEO Optimization**
  - Best-practice SEO structure:
    - Meta title optimized for CTR (50–60 characters, primary keyword front-loaded)
    - Meta description with clear value proposition (150–160 characters)
    - Proper heading hierarchy: single H1, logical H2/H3 nesting
    - Keyword density analysis (target 1–2% for primary keyword)
    - Internal/external linking recommendations
    - Image alt text generation
    - Readability scoring (Flesch-Kincaid grade level targeting Grade 8–10)
    - URL slug optimization

- Live animated stage indicators with progress percentage
- Error handling with detailed error messages from API responses

**Step 3 — Quality Assessment & Preview** (`step-3-preview.tsx`)
- Two-column layout: content preview (left, 2/3 width) + sidebar metadata (right, 1/3 width)

  **Quality Dashboard** (top, 4-column metric cards):
  - **AI Detection**: human-likeness percentage score (ShieldCheck icon, green)
  - **SEO Score**: out of 100 with rating label (BarChart3 icon, blue)
  - **Readability**: Flesch-Kincaid grade level with structure assessment (FileText icon, amber)
  - **Word Count**: total words with post length indicator (Edit icon, purple)

  **Content Preview** (main area):
  - Featured image placeholder with gradient overlay
  - Full rendered HTML content in prose typography (`prose prose-lg`)
  - Properly formatted headings, paragraphs, blockquotes, lists

  **AI Confidence Panel** (`ai-confidence-panel.tsx`, sidebar):
  - 4 animated circular progress indicators with color-coded thresholds (green >= 80, amber >= 60, red < 60):
    - **SEO Score**: keyword optimization quality
    - **Readability**: targets Grade 8 reading level
    - **Originality**: unique content percentage (plagiarism-free)
    - **Fact Check**: verified claims percentage
  - Overall confidence score (average of all 4)
  - Animated on mount with smooth Framer Motion transitions

  **Metadata Card** (sidebar):
  - Title tag display
  - Meta description preview
  - Keywords & tags as Badge components

  **Sources Card** (sidebar):
  - List of research sources used with green verification dots
  - Hover-to-reveal external link button per source
  - "View All Citations" expandable button

  **Actions** (header bar):
  - **Regenerate Full Post**: re-run the entire AI pipeline from scratch (research + draft + image + SEO)
  - **Regenerate Section**: re-generate a specific section individually without affecting the rest of the post (2 credits)
  - **Regenerate Image**: re-generate the featured image with a new prompt or adjusted keywords
  - **Regenerate SEO**: re-run SEO optimization only (meta title, description, keywords, alt text)
  - **Alternatives** (Pro feature, purple badge): generate variant versions of the full content
  - **Continue to Editor**: opens content in Tiptap rich text editor for manual refinement

**Step 4 — Template Selection** (`step-4-templates.tsx`)
- 24 templates across 4 categories: Modern, Minimalist, Developer, Classic
- **AI-Powered Recommendations**: auto-suggests best templates based on topic & audience (`getRecommendedTemplates()`), recommended templates sorted to top with badge indicators
- Category filter tabs (All, Modern, Minimalist, Developer, Classic)

  **Live Preview Modal** (`template-preview-modal.tsx`) — the core of this step:
  - Full-screen modal (95vw x 90vh) showing exactly how the blog post will look in the selected template
  - **Responsive Device Toggles**: switch between Desktop, Tablet (768px), and Mobile (375px) views to preview the layout on all screen sizes
  - Renders the actual generated content inside the template with:
    - Hero image area with template-specific gradient colors
    - Post title, author, reading time, and publish date
    - Lead paragraph highlighting template features
    - Body content with blockquotes and formatting
    - Template-specific font styling (serif, mono, sans based on template ID)
  - **Select Template** button to confirm choice, or **Cancel** to go back to browsing
  - Smooth CSS transitions when switching between device sizes

  **Customize Sheet** (slide-out panel):
  - Accent color picker (preset palette of brand colors)
  - Font pairing selection (sans/serif/mono via RadioGroup)
  - Changes reflect immediately in the template preview

**Step 5 — SEO & Publish** (`step-5-publish.tsx`)
- **SEO Settings Card**: editable meta title (with 50–60 char guideline), meta description (with 150–160 char guideline), live character count with color feedback
- **Google Search Preview**: real-time SERP mockup showing how the post will appear in search results
- **Social Previews**: tabbed Twitter/LinkedIn preview cards showing how the post will look when shared
- **Scheduling**: publish now or schedule for later (date picker via Calendar component)
- **Actions**: Save as Draft or Publish Now / Schedule Post
- Publishes via `/api/publish` with platform selection, then redirects to content library

**Supporting Components**
| Component | Purpose |
|-----------|---------|
| `wizard-shell.tsx` | Full-page wizard layout wrapper |
| `wizard-modal-shell.tsx` | Modal variant of wizard layout |
| `wizard-stepper.tsx` | Step indicator / progress navigation bar |
| `content-type-selector.tsx` | 4-type content picker with icons, word ranges, credit costs |
| `credit-estimator.tsx` | Real-time credit cost calculator based on config |
| `ai-confidence-panel.tsx` | AI score, SEO score, readability, word count display |
| `template-preview-modal.tsx` | Full-screen template preview overlay |

### 2.2 AI Pipeline (`lib/ai/pipeline.ts`)
Multi-model orchestration with fallback chains:
1. **Research** (Claude Haiku 4.5) — Topic research, SEO keywords, content outline
2. **Drafting** (Claude Sonnet 4.6) — Full blog post generation from research
3. **Image Generation** (Replicate) — AI images matched to content
   - Starter: FLUX Schnell (fast)
   - Pro: FLUX Dev (professional)
   - Agency: FLUX Pro (premium)
   - Text-in-Image: Ideogram v2 (when text/typography needed)
   - Fallback: Stable Diffusion XL

**Fallback Provider**: Google Gemini 2.5 Flash (`lib/ai/gemini.ts`) — used as a fallback when Claude models fail or API usage is exhausted. Not the primary provider for any task.

### 2.3 Rich Text Editor (`/editor/[id]`)
Full-featured writing environment built on Tiptap v2 for post-generation editing and refinement.

**Editor Layout** (`editor-layout.tsx`):
- 3-panel responsive layout with animated sidebars:
  - **Left**: Template sidebar (slide-in via Framer Motion AnimatePresence)
  - **Center**: Main editor canvas with responsive width — adapts to device preview mode (desktop: max-w-screen-lg, tablet: 768px, mobile: 375px)
  - **Right**: SEO analysis sidebar (slide-in toggle)
- Smooth sidebar transitions with layout shift animation

**Main Editor** (`editor.tsx`):
- Tiptap v2 core with extensions: StarterKit, Image, Placeholder, Markdown, TaskList, TaskItem, plus custom extensions (SlashCommand, AIBlock)
- **Autosave**: 3-second debounce using `useDebouncedCallback` — saves content to Supabase `drafts` table automatically on every edit
- **Auto-title extraction**: Automatically pulls the first H1 heading from the document as the post title
- **Device width preview**: Switch between desktop, tablet (768px), and mobile (375px) views to see how content will look on different screens while editing
- Prose typography styling (`prose prose-lg dark:prose-invert`) for realistic content rendering

**Toolbar** (`toolbar.tsx`):
- Sticky top bar with:
  - Back-to-dashboard navigation link
  - Post title display (auto-extracted from content)
  - **Animated status badge**: pulsing animation with color changes for different states — "Optimizing" (amber pulse), "Writing" (purple pulse), "Saved" (green static), powered by Framer Motion
  - **Device toggles**: Monitor / Tablet / Smartphone icon buttons to switch editor canvas width
  - **SEO sidebar toggle**: Show/hide the real-time SEO analysis panel
  - **Templates toggle**: Show/hide the template switcher sidebar
  - **Publish button**: Opens multi-platform publish dialog

**Bubble Menu** (`bubble-menu.tsx`):
- Context-sensitive formatting toolbar that appears on text selection (hidden on empty or node selections)
- Quick-access toggles: **Bold**, **Italic**, **Code** (inline), separator, **H1**, **H2**
- Floats directly above selected text via Tippy.js positioning

**Floating Menu** (`floating-menu.tsx`):
- Block-level insertion menu that appears on empty lines / new blocks
- **AI Write** button (Sparkles icon, purple themed): inserts an AI-generated content block at cursor position using the AIBlock extension
- Quick block insertion: **H1**, **H2**, **Bullet List**
- Positioned at the left edge of empty paragraphs

**SEO Sidebar** (`seo-sidebar.tsx`):
- Real-time SEO analysis that updates on every editor change:
  - **Word count**: live total from editor text content
  - **Reading time**: calculated at 200 words per minute
  - **Keyword density**: percentage of target keyword appearances vs total words
  - **Readability score**: Flesch-Kincaid grade level with syllable counting (`countSyllables()` function)
- **SEO score calculation**: starts at base 60, adds points for word count (>600: +10, >1000: +5), keyword density (0.5–2.5%: +15), and readability (>60: +10)
- **Auto-fix button**: AI-powered one-click SEO improvements (triggers `isFixing` loading state)

**Blog Quality Score** (`blog-quality-score.tsx`):
- 4-metric quality assessment calculated from editor content:
  - **SEO**: title length, keyword presence, word count >300, has proper headings
  - **Readability**: average sentence length, paragraph count, word count >500
  - **Engagement**: questions in content, exclamations, numbers/stats, quotes, word count >800
  - **Overall**: weighted average of all 3 sub-scores
- **Auto-optimize button**: premium feature (`isPremium` prop) — AI applies fixes to improve all scores in one click

**Publish Dialog** (`publish-dialog.tsx`):
- Modal dialog for multi-platform publishing directly from the editor
- Fetches user's connected platforms from Supabase `connections` table on open
- Platform selector dropdown (defaults to first connected platform)
- Publishes via `POST /api/publish` with platform, title, content, and status
- Shows success state with published URL link, or error message on failure

**Template Sidebar** (`template-sidebar.tsx`):
- Slide-in panel for switching blog templates while editing
- Live template preview updates the editor styling in real-time

**Custom Extensions** (`extensions/`):
| Extension | Purpose |
|-----------|---------|
| `slash-command.tsx` | Type `/` to open a command palette for inserting blocks, headings, lists, images, and AI content |
| `ai-block.ts` + `ai-block-view.tsx` | Custom Tiptap node for AI-generated content blocks — renders inline AI suggestions with accept/reject actions |
| `drag-handle.tsx` | Drag-and-drop handle for reordering content blocks by dragging |

### 2.4 Blog Templates (`lib/templates/registry.ts`)
24 templates across 4 categories, each with unique visual identity, use cases, and feature sets.

**Template Data Model** (`BlogTemplate` interface):
- `id` — Unique identifier (used in wizard config as `selectedTemplateId`)
- `name` — Display name
- `category` — One of: `modern`, `minimalist`, `developer`, `classic`
- `description` — Template purpose and visual style
- `features` — Array of 3 standout characteristics (e.g. "Rich typography", "Code blocks", "Parallax effects")
- `useCases` — Array of ideal content types (e.g. "Tutorials", "Lifestyle", "Tech news")
- `color` — Tailwind gradient classes for hero/preview areas (e.g. `from-slate-900 to-slate-700`)
- `tags` — Search/filter labels

**Categories & Templates**:

| Category | Templates | Best For |
|----------|-----------|----------|
| **Modern** | Novela (editorial/dark mode), Massively (parallax/visual), Revista (magazine/grid), Blogy (lifestyle/contemporary) | Visual storytelling, lifestyle, news, magazines |
| **Minimalist** | Purist (typography/whitespace), Lumen (vertical nav/author-centric) | Personal blogs, thought leadership, portfolios |
| **Developer** | DevBlog (code blocks/sidebars), Avision (tech news/carousels) | Tutorials, documentation, tech reviews, SaaS blogs |
| **Classic** | Clean Blog (single-column/SEO), Future Imperfect (magazine sidebar/metadata) | General blogging, business updates, opinion pieces |

**Customization System** (per-template):
- **Accent color picker**: preset palette of brand colors — stored as hex value, applied to links, buttons, highlights, and accent elements throughout the template
- **Font pairing selector**: 3 options via RadioGroup — Sans (clean/modern), Serif (editorial/traditional), Mono (developer/technical)
- Changes apply instantly in both the template preview and the final published output

**AI-Powered Recommendations** (`getRecommendedTemplates()`):
- Analyzes the user's topic, audience, and content type from wizard configuration
- Scores each template based on relevance and sorts recommended templates to the top of the grid
- Recommended templates display a badge indicator to guide the user's selection

**Template Selection Flow**:
1. Browse templates in a responsive grid with category filter tabs (All, Modern, Minimalist, Developer, Classic)
2. Click any template card to open the **Live Preview Modal** (full-screen, responsive device toggles — see Step 4 above)
3. Open the **Customize Sheet** (slide-out panel) to adjust accent color and font pairing
4. Confirm selection — template ID saved to wizard store for use in publishing and editor rendering

### 2.5 Multi-Platform Publishing (`lib/publish/`)
End-to-end publishing system with 6 platform bridges, encrypted credential storage, connection testing, and publish history tracking.

**Platform Bridges**:

| Platform | API | Auth Method | Credentials Required | Bridge File |
|----------|-----|-------------|---------------------|-------------|
| WordPress | REST API v2 | Basic Auth (App Password) or Native Plugin | URL, username, application password | `wordpress-bridge.ts` |
| Ghost | Admin API | JWT Token | URL, Admin API key | `ghost-bridge.ts` |
| Medium | API v1 | Bearer Token | Integration token | `medium-bridge.ts` |
| Webflow | CMS API v2 | Bearer Token | API token, site ID | `webflow-bridge.ts` |
| LinkedIn | Share API v2 | OAuth 2.0 Bearer | Access token | `linkedin-bridge.ts` |
| Twitter/X | API v2 | OAuth 2.0 Bearer | Bearer token | `twitter-bridge.ts` |

**Bridge Architecture** (shared across all bridges):
- Each bridge is a class with `testConnection()` and `publishPost()` methods
- All external API calls use `AbortSignal.timeout(10_000)` — 10-second hard timeout
- Credentials encrypted with AES-256-GCM (`lib/crypto.ts`) before database storage, decrypted on read
- Error responses return user-friendly messages — no stack traces or raw API errors exposed to client
- JSON error parsing with fallback messages for unexpected responses

**Connection Testing** (`/api/publish/test`):
- POST route that instantiates the appropriate bridge class based on platform
- Calls `bridge.testConnection()` which hits each platform's identity/site endpoint:
  - WordPress: `GET /wp-json/wp/v2/users/me`
  - Ghost: `GET /ghost/api/admin/site/`
  - Medium: `GET https://api.medium.com/v1/me`
  - Webflow: `GET https://api.webflow.com/v2/sites/{siteId}`
  - LinkedIn: `GET https://api.linkedin.com/v2/userinfo`
  - Twitter/X: `GET https://api.twitter.com/2/users/me`
- Returns success with platform-specific confirmation (site name, username, handle) or failure with actionable error message
- Protected by auth (`getUser()`), rate limiting (20 req/min), and Zod input validation

**Publishing Flow** (`/api/publish`):
1. Validates payload against `publishSchema` (Zod)
2. Authenticates user via `getUser()`
3. Rate limits (Upstash Redis, 20 req/min)
4. Saves post to Supabase `drafts` table with title, content (HTML/JSON), status, scheduled_for, meta_description, settings
5. Returns saved post data

**Connection Management UI**:

- **Connection Dialog** (`connection-dialog.tsx`) — 3-step wizard:
  1. **Instructions**: Platform selection grid with step-by-step setup guides and external doc links (WP Admin, Ghost integrations, etc.)
  2. **Credentials**: Platform-specific forms with password masking, copy-to-clipboard, and visibility toggles
  3. **Test & Save**: Tests connection before saving — save button only enabled after successful test. Upserts to `connections` table with encrypted credentials

- **Connections Dashboard** (`connections-client.tsx`):
  - Grid view of all 8 supported platforms (6 bridges + Hashnode, Substack via email-to-post)
  - Category filtering: All, CMS (WordPress/Ghost/Webflow/Hashnode/Substack/Dev.to), Social (LinkedIn/Twitter)
  - Search across platform names
  - Connection stats bar: total connected, CMS count, social count
  - Per-platform actions: Configure, Test, Disconnect (with confirmation dialog)

- **Connection Details Panel** (`connection-details-panel.tsx`):
  - Slide-in right drawer (Framer Motion animated) showing connection details
  - Publish history: last 10 publishes with status (success/failed), post title, published URL, and timestamp
  - Connection stats: posts published count, last activity time
  - Auto-publish toggle (UI-ready for future implementation)
  - Test connection and disconnect actions

- **Connect Widget** (`connect-widget.tsx`):
  - Dashboard sidebar widget showing 3 most recent connections
  - Platform icon, name, URL, and status indicator (Live/Off)
  - Quick link to full connections management page

**Database Schema**:
- `connections` table: `id`, `user_id`, `platform`, `site_url`, `display_name`, `status` (active/inactive), `credentials` (JSONB, encrypted), `created_at`, `updated_at` — unique constraint on `(user_id, platform)` for upsert support
- `publish_history` table: `id`, `draft_id` (FK → drafts), `platform`, `status` (success/failed), `published_url`, `published_at`, `error_message`

### 2.6 Dashboard (`/dashboard`)
Central hub for content management, AI usage tracking, and quick actions. Uses dashboard context (user, profile) and workspace context for data filtering.

**Main Dashboard Layout** (`app/dashboard/page.tsx`):
- Greeting header with user name and "New Campaign" button
- Stats row → Recent drafts table (left 2/3) + sidebar widgets (right 1/3)
- Fetches drafts from Supabase, supports delete mutations, refreshes sidebar badges

**Core Widgets**:

| Widget | What It Shows |
|--------|---------------|
| **Stats Overview** | 4 animated cards: Credits Remaining (with progress bar), Total Drafts, SEO High Scores (90+), Published Posts — color-coded icons, framer-motion number animations |
| **Recent Drafts** | Last 5 drafts with title, status badge (draft/published), credits used, word count — row click opens editor, dropdown for Edit/View Live/Delete, empty state with "Generate First Post" CTA |
| **Quick Actions** | Single input to start generating — type a topic or pick from 4 hot trending topics (fetched from `/api/hot-topics` with refresh), navigates to `/dashboard/new?topic={topic}` |
| **Credit Meter** | Compact usage bar — remaining credits, total used this period, color-coded thresholds (green <50%, amber 50–80%, red >80%), optional "Refill" button |
| **Connect Widget** | 3 most recent platform connections with icon, name, URL, and Live/Off status — links to full connections page |
| **Onboarding Checklist** | 5-step new user guide (Profile, Connect Platform, Create Post, Brand Voice, Schedule) — progress bar, auto-hides when all complete |

**Analytics & Insights**:

| Widget | What It Shows |
|--------|---------------|
| **Analytics Dashboard** | KPI cards (Total ROI, Content Velocity, Est. Traffic, Authority Score) with trend indicators + Recharts area/bar charts for traffic growth and content output |
| **AI Stats Widget** | 4 cards: Posts Generated (Claude Sonnet 4.6), AI Images Created (FLUX), Time Saved, Platforms Connected — each with provider badge |
| **AI Insights Banner** | Rotating carousel of AI-powered recommendations (SEO improvements, best posting times, goal progress, trending topics) — dismissible, with action buttons |
| **Goals Progress** | Circular progress for monthly post goal — streak indicator, edit goal dialog, color-coded gradient |
| **Activity Feed** | Timeline of recent actions (draft created, platform connected, post published) with icons and timestamps |

**Content Management**:

| Widget | What It Shows |
|--------|---------------|
| **Blog Table** | Full content library — checkbox selection for bulk actions, sortable columns (Title, Status, Optimization, Modified, Language), search bar, view/status/language filters, pagination, per-row actions (Edit, Preview, Visit Site, Delete) |
| **Credits Top-Up Modal** | 4 credit packs (30/$9, 80/$19, 200/$39, 500/$79) with per-credit pricing — integrates with Dodo Payments checkout |
| **Upgrade Prompt** | Plan upgrade modal showing current vs required plan, 6 benefits list, routes to billing settings — 30-day money-back guarantee badge |

**Quick AI Dialogs** (accessible from dashboard):

| Dialog | Purpose |
|--------|---------|
| **Smart Ideas** | AI-generated content ideas based on niche and past posts |
| **Generation Modal** | Quick single-post generation without full wizard flow |
| **Research Dialog** | Quick topic research returning key findings |
| **Image Dialog** | Quick AI image generation with prompt input |

**Dashboard Sub-Pages**:
Analytics, Calendar, Connections, Content Library, QA, Research, Settings, Team

### 2.7 SEO Tools
SEO analysis and optimization available across the wizard, editor, and dashboard — combining real-time client-side heuristics with AI-powered optimization.

**AI SEO Optimization** (`/api/ai/optimize`):
- Takes HTML content + target keyword + optional instructions, returns improved HTML with better keyword density and readability
- Model: Claude Haiku 4.5 — cost: 1 credit
- Called from the editor's Auto-Fix button and Blog Quality Score's Auto-Optimize (premium)

**Real-Time SEO Analysis** (editor sidebar — `seo-sidebar.tsx`):
- Calculates on every keystroke (no API call):
  - Word count, reading time (200 wpm), keyword density (regex match on primary keyword), Flesch-Kincaid readability score (with syllable counting)
- Scoring formula: base 60 + word count bonus (>600: +10, >1000: +5) + keyword density in range 0.5–2.5% (+15) + readability >60 (+10)
- SEO checklist: word count >600, keyword present, optimal density, readability >60
- Auto-Fix button: sends content to `/api/ai/optimize`, replaces editor content with improved version (1 credit)

**Blog Quality Score** (editor — `blog-quality-score.tsx`):
- Three weighted sub-scores calculated client-side (300ms debounce):
  - **SEO (40%)**: title length, keyword presence, word count >300, has proper headings
  - **Readability (30%)**: average sentence length, paragraph count, word count >500
  - **Engagement (30%)**: questions, exclamations, numbers/stats, quotes, word count >800
- Color-coded ratings: green (≥80), orange (60–79), yellow (40–59), red (<40)
- Auto-Optimize button (premium only): AI applies fixes across all three metrics (1 credit)

**SEO Score Indicator** (`seo-score-indicator.tsx`):
- Reusable badge/progress bar component used in content tables and cards
- Dynamic labels: Excellent (≥80), Good (≥70), Fair (≥50), Needs Work (≥40), Poor (<40)

**Content Refresh & Audit** (`/api/refresh/audit`):
- Bulk staleness detection for existing WordPress posts — fetches posts via WordPressBridge, analyzes with AI
- Model: Google Gemini 2.5 Flash — cost: free (no credit deduction)
- Returns per-post status (`up-to-date`, `needs-refresh`, `critical`) with reason and suggested updates
- Identifies outdated statistics, dates, and factual claims against current date

**Meta Tags & Search Preview** (wizard Step 5 — `step-5-publish.tsx`):
- Editable meta title (50–60 char guideline) and meta description (150–160 char guideline) with live character counters
- Google SERP preview showing how the post will appear in search results
- Social preview cards (Twitter/LinkedIn) showing how the post looks when shared

**Headline Generator** (`/tools/headline-generator`):
- Free public SEO tool — generates optimized headline variations for a given topic
- No authentication or credits required

### 2.8 Multi-Workspace (`lib/workspace-context.tsx`)
Isolated content spaces per user — each workspace has its own drafts, settings, and defaults. User-scoped with RLS isolation at the database level.

**Workspace Properties**:
- `name` — Display name
- `emoji` — Icon from 12 presets (✦, 🚀, 💡, 🎯, 🌍, ✍️, 📈, 🔥, 💼, 🎨, 🤖, ⚡)
- `color` — Gradient theme from 6 options (teal, red/orange, gold, blue, purple, pink)
- `default_language` — One of 6 languages (EN, ES, FR, DE, PT-BR, HI)
- `default_style` — Default writing style (defaults to `professional`)
- `default_tone` — Default writing tone (defaults to `neutral`)
- `is_active` — Only one workspace active at a time
- `post_count`, `last_activity_at` — Auto-tracked metrics

**Workspace Context** (React Context provider):
- **State**: workspaces array, activeWorkspace (derived from `is_active`), isLoading
- **CRUD operations**:
  - `createWorkspace()` — New workspace with defaults
  - `updateWorkspace()` — Partial updates with timestamp
  - `deleteWorkspace()` — Blocked if last workspace or currently active
  - `duplicateWorkspace()` — Clones workspace with "(Copy)" suffix, inherits all settings
- `switchWorkspace()` — Deactivates all, activates selected (optimistic update with fallback refresh)
- `getWorkspaceAnalytics()` — Calculates from drafts table: total/published/draft posts, total words, avg SEO score, avg word count
- **Real-time subscriptions**: Supabase real-time on `drafts` and `workspaces` tables — auto-refreshes on any changes

**Workspace Switcher** (sidebar — `workspace-switcher.tsx`):
- Dropdown showing all workspaces with emoji, name, post count, and language
- Click to switch, delete on hover (inactive workspaces only)
- Inline create form: name input + 12 emoji picker + 6 language buttons + 6 gradient color pickers
- Collapsed sidebar mode shows emoji badge only with active indicator (teal dot)

**Workspaces Widget** (dashboard — `workspaces-widget.tsx`):
- Card grid with per-workspace actions: edit (inline form), delete, duplicate, generate post (routes to `/dashboard/new?workspace={id}`)
- Analytics panel (active workspace only): total posts, published posts, avg SEO score, total words written
- Last activity timestamp in relative format

**Tier-based limits**: Starter (1 workspace), Pro (3), Agency (10)

### 2.9 Multilingual Content
Native-quality AI content generation in 6 languages — no translation layers. AI researches, writes, and optimizes SEO directly in the target language.

**Supported Languages** (`language-selector.tsx`):

| Code | Language | Flag | Notes |
|------|----------|------|-------|
| `en` | English | 🇺🇸 | Default |
| `es` | Spanish | 🇪🇸 | |
| `fr` | French | 🇫🇷 | Register-aware (tu/vous based on context) |
| `de` | German | 🇩🇪 | Compound noun conventions, Sie/du register |
| `pt-br` | Portuguese (Brazil) | 🇧🇷 | Brazilian conventions — avoids European PT-PT phrasing |
| `hi` | Hindi | 🇮🇳 | Native Devanagari script, not romanized |

**Language Selection Points**:
- **Wizard Step 1**: "Native Language" selector in the configuration panel — stored in Zustand wizard store (persisted across page refresh)
- **Workspace defaults**: Each workspace stores a `default_language` — new posts inherit the workspace language
- **Research Dialog**: Language selector in the dialog header for quick research requests

**Language Flow Through Pipeline**:
1. User selects language → stored in wizard store
2. `/api/ai/research` — Claude Haiku 4.5 researches in target language with language-specific instructions
3. `/api/ai/generate` — Claude Sonnet 4.6 writes full post in target language
4. SEO metadata generated in target language (URL slugs remain English)
5. Fallback: Gemini receives the same language parameter if Claude fails

**Language-Specific Prompt Engineering** (`lib/ai/anthropic.ts`):
- `LANGUAGE_MAP` converts codes to full names (e.g. `pt-br` → `Portuguese (Brazil)`)
- `getLanguageInstructions()` adds region-specific guidance per language (PT-BR vs PT-PT, German Sie/du, French tu/vous, Hindi Devanagari script)
- System prompts enforce: `"All output content MUST be in ${targetLanguage}"`
- Same instructions mirrored in Gemini fallback (`lib/ai/gemini.ts`)

**Validation**: `LANGUAGE_ENUM` Zod schema validates all language parameters in API routes — defaults to `en` if not provided

**Credit parity**: All 6 languages cost the same credits — no premium pricing for non-English content

### 2.10 Content Length Options
Three content depth tiers selected in wizard Step 1, controlling how much content the AI generates.

**Length Tiers** (`BlogLength` type in `wizard-store.ts`):

| Option | Label | Word Range | Use Case |
|--------|-------|-----------|----------|
| `quick` | Informational | 800–1,200 words | Short posts, news updates, quick takes |
| `standard` | Authority | 1,500–2,000 words | Regular blog posts, how-to guides |
| `comprehensive` | Comprehensive | 2,200–2,500+ words | In-depth guides, pillar content, long-form authority pieces |

**Where It's Used**:
- **Wizard Step 1**: Select dropdown in the configuration panel — stored in Zustand wizard store as `config.length` (default: `standard`)
- **Research prompt**: Passed to Claude Haiku 4.5 as "Content Depth" to calibrate research scope and detail level
- **Draft prompt**: Included in the generation prompt to guide Claude Sonnet 4.6 on target word count and content depth

**Credit cost**: Fixed at 14 credits per full post regardless of content length — length does not affect pricing

### 2.11 Design System
Dark-first design — all CSS custom properties default to dark values with no light/dark toggle. The entire app uses a unified dark theme with glassmorphism and glow effects.

**Color System** (`app/globals.css` `:root`):

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#08090D` | Page background |
| `--surface` | `#0F1219` | Cards, popovers, inputs |
| `--surface-2` | `#161A24` | Secondary surfaces, muted areas |
| `--surface-3` | `#1C2030` | Tertiary surfaces |
| `--ink` | `#E8EAF0` | Primary text (headings) |
| `--ink-soft` | `#B0B6C8` | Body text |
| `--ink-muted` | `#7A8099` | Muted text, placeholders |
| `--ink-faint` | `#4A4F60` | Faintest text, disabled states |
| `--red` | `#EF4444` | Primary accent, CTAs, destructive |
| `--teal` | `#14B8A6` | Success, secondary accent |
| `--gold` | `#F59E0B` | Warnings, highlights |
| `--border` | `rgba(255,255,255,0.08)` | Default borders |
| `--border-dk` | `rgba(255,255,255,0.12)` | Stronger borders |

**Glassmorphism Utilities**:
- `.glass` — frosted glass card: `rgba(15,18,25,0.5)` + `backdrop-filter: blur(16px)` + subtle border
- `.glass-hover` — interactive glass with hover state: `rgba(15,18,25,0.7)` + brighter border
- `.glass-card` — higher-opacity glass: `rgba(15,18,25,0.6)` + `blur(20px)`

**Glow Effects**:
- `.glow-red` — red accent glow: `box-shadow: 0 0 40px -10px rgba(239,68,68,0.3)`
- `.glow-teal` — teal accent glow: `box-shadow: 0 0 40px -10px rgba(20,184,166,0.3)`
- `.glow-primary` — primary brand glow: `box-shadow: 0 0 60px -15px rgba(239,68,68,0.25)`

**Shadows** (deeper for dark mode):
- `--shadow`: `0 1px 3px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.2)`
- `--shadow-lg`: `0 2px 8px rgba(0,0,0,0.4), 0 16px 40px rgba(0,0,0,0.3)`

**Sidebar**: Harmonized with main dark background (`--sidebar-bg: #08090D`), matching the page background for a seamless feel.

**Tiptap Prose Overrides** (in `globals.css`):
- `.ProseMirror` — uses `var(--foreground)` for text color
- Headings (h1–h6) use `var(--ink)` for strong contrast
- Paragraphs use `var(--ink-soft)` for comfortable reading
- Code blocks use `var(--surface-2)` background with `var(--border)` border
- Blockquotes use `var(--red)` left border accent

**Typography**: Syne (display), DM Sans (body), DM Mono (code) — loaded via `next/font`.

### 2.12 Imagen 4 Developer Tool
Internal tool for generating production static assets (hero images, section backgrounds, illustrations, marketing visuals) using Google Imagen 4. **NOT user-facing** — no credit deduction.

**Files**:
- `lib/ai/imagen.ts` — Imagen 4 client using `@google/genai` SDK, lazy-initialized with `GEMINI_API_KEY`
- `app/api/ai/imagen/route.ts` — POST endpoint: validate → auth → rate limit → generate → respond
- `app/dashboard/dev/imagen/page.tsx` — Developer UI page

**Models** (configured in `lib/ai/config.ts` under `imagen` key):
- **Standard**: `imagen-4.0-generate-001` — ~$0.04/image, 5–15s
- **Fast**: `imagen-4.0-fast-generate-001` — ~$0.02/image, 2–5s

**Developer UI Features** (`/dashboard/dev/imagen`):
- Prompt textarea + negative prompt input
- Aspect ratio selector: 1:1, 16:9, 9:16, 4:3, 3:4
- Model selector: standard / fast
- Image count: 1–4 images per generation
- Image preview grid with download and copy-base64 buttons
- Generation history in local state

**Security**:
- Auth: required (Supabase `getUser()`)
- Rate limit: Upstash Redis (shared 20 req/min per user)
- Credit deduction: none (developer tool)
- `maxDuration = 60` for Vercel Pro

**Validation**: `imagenSchema` in `lib/validation.ts` — prompt (5–2,000 chars), aspectRatio, numberOfImages (1–4), negativePrompt (max 1,000 chars), model (standard/fast)

---

## 3. Monetization & Pricing

### Lifetime Deal Tiers (`lib/pricing.ts`)
One-time payment, monthly credit refresh. No recurring subscriptions — credits reset each month to the tier's limit.

| Tier | Price | Credits/Month | $/Credit | Workspaces | Users | Image Quality |
|------|-------|---------------|----------|------------|-------|---------------|
| Trial | $1 | 17 | $0.06 | 1 | 1 | FLUX Schnell |
| Starter | $49 | 100 | $0.49 | 1 | 1 | FLUX Schnell |
| Pro | $99 | 300 | $0.33 | 3 | 3 | FLUX Dev |
| Agency | $199 | 1,000 | $0.20 | 10 | 10 | FLUX Pro |

- Pro tier marked as "Most Popular" on the pricing page
- On purchase: webhook sets `subscription_tier`, `credits_monthly_limit`, `credits_remaining`, and `subscription_status: "active"` on the user's profile

### Credit Top-Up Packs (`credits-topup-modal.tsx`)
One-time purchases that add credits permanently — credits from top-ups never expire and are not affected by monthly resets.

| Pack | Price | Credits | $/Credit | Badge |
|------|-------|---------|----------|-------|
| Small | $9 | 30 | $0.30 | — |
| Medium | $19 | 80 | $0.24 | Most Popular |
| Large | $39 | 200 | $0.20 | — |
| XL | $79 | 500 | $0.16 | Best Value |

**Purchase flow**:
1. User selects a pack in the top-up modal (shows current balance + per-credit pricing)
2. `createDodoCheckout()` generates a Dodo checkout URL with `metadata: { type: 'credit_topup', credits }`
3. User completes payment on Dodo → redirected to `/payment/success`
4. Webhook receives `payment.success` → calls atomic `add_credits` RPC → logs to `purchases` table → sends confirmation email via Resend

### Credit Costs Per Action
| Action | Credits | Triggered By |
|--------|---------|-------------|
| Research | 2 | Wizard Step 2, Research Dialog |
| Writing | 8 | Wizard Step 2 |
| Image generation | 3 per image | Wizard Step 2, Image Dialog |
| SEO optimization | 1 | Wizard Step 2 |
| Content optimization | 1 | Editor Auto-Fix, Auto-Optimize |
| Content ideas | 1 | Smart Ideas Dialog |
| Section regeneration | 2 | Step 3 Regenerate Section |
| **Full post (1 image)** | **14** | Wizard full pipeline |
| Content refresh/audit | Free | Dashboard QA |

**`calculatePostCost(imageCount)`** (`lib/pricing.ts`):
- Formula: Research (2) + Writing (8) + Image (3 × imageCount) + SEO (1)
- 0 images = 11 credits, 1 image = 14, 2 images = 17, 3 images = 20

### Credit System
Atomic credit operations to prevent race conditions — no SELECT-then-UPDATE pattern.

**Deduction flow** (every AI route):
1. Pre-check: query `credits_remaining` from profile before making any AI call
2. Execute AI/external call
3. Deduct: call `deduct_credits` RPC (`WHERE credits_remaining >= p_amount`) — fails atomically if insufficient
4. Both `deduct_credits` and `add_credits` are `SECURITY DEFINER` Postgres functions

**Credit UI**:
- **Credit Meter** (`credit-meter.tsx`): usage progress bar with color thresholds — teal (<50%), gold (50–80%), red (>80%)
- **Sidebar Credit Meter** (`sidebar-credit-meter.tsx`): expanded shows remaining credits + status message + "Buy Top-Up Pack" button; collapsed shows icon with tooltip. Status messages: ">50% → ~X posts remaining", "20–50% → Running low", "<20% → Almost out" (pulsing red indicator)
- **Credit Estimator** (`credit-estimator.tsx`): real-time cost preview in wizard Step 1 based on selected options

### Payment Infrastructure (`lib/dodo-payments.ts`)
**Processor**: Dodo Payments (Merchant of Record) — handles global tax, India-specific compliance (UPI/GST), and LTD support.

**Webhook handler** (`/api/webhooks/dodo`):
- **Security**: HMAC-SHA256 signature verification with `timingSafeEqual()` + UUID validation on `client_reference_id` — signature checked before any database operations
- **Two payment paths**:
  - **Credit top-up** (`metadata.type === 'credit_topup'`): calls `add_credits` RPC → sends confirmation email → logs to `purchases` table
  - **LTD subscription**: updates profile with `subscription_tier`, `credits_monthly_limit`, `credits_remaining`, `subscription_status`
- **Purchase logging**: every transaction recorded in `purchases` table (user_id, product_id, product_name, amount, credits_added, payment_status, created_at)

**Confirmation email** (`lib/emails/credit-purchase-confirmation.ts`):
- Responsive HTML email via Resend: brand logo, payment confirmed badge, new account balance (large highlight), product details, credits added, amount charged, "Start Generating Content" CTA

**Payment pages**:
- `/payment/success`: confetti animation, fetches updated credit balance, shows new balance + receipt info ("Credits never expire", "Receipt sent to email"), CTAs to generate or go to dashboard
- `/payment/failure`: error display (accepts `?error` query param), common issues list (insufficient funds, card declined, timeout), retry CTA + support email link

### Pricing UI
- **Landing page** (`components/landing/pricing.tsx`): 3 pricing cards (Starter, Pro, Agency) with feature lists and "LTD Launch" / "Limited Spots" badges, 7-day money-back guarantee callout
- **Upgrade Prompt** (`upgrade-prompt.tsx`): modal showing current plan vs required plan, 6 benefits list, routes to `/dashboard/settings?tab=billing`, 30-day money-back guarantee badge
- **Purchase History** (`settings/credit-purchase-history.tsx`): table of last 10 purchases with product name, credits added, amount, status badge (completed/pending), date — displayed in Settings page

---

## 4. Architecture

### API Routes (`app/api/`)
| Route | Purpose | Credit Cost | AI Provider |
|-------|---------|-------------|-------------|
| `ai/generate` | Full post creation | 14 (1 image) | Claude Sonnet 4.6 → Gemini fallback |
| `ai/draft` | Research + writing pipeline | 10 | Claude Haiku 4.5 + Sonnet 4.6 |
| `ai/research` | Topic research | 2 | Claude Haiku 4.5 → Gemini fallback |
| `ai/ideas` | Content ideas generation | 1 | Claude Haiku 4.5 |
| `ai/optimize` | SEO optimization | 1 | Claude Haiku 4.5 |
| `ai/image` | Image generation | 3 | FLUX / Ideogram via Replicate |
| `publish` | Dispatch to platform bridges | 0 | — |
| `publish/test` | Connection test | 0 | — |
| `hot-topics` | Trending topic lookup | 0 | — |
| `refresh/audit` | Content refresh/audit | 0 | Gemini 2.5 Flash |
| `webhooks/dodo` | Payment webhook | N/A | — |
| `ai/imagen` | Developer asset generation (Imagen 4) | 0 | Google Imagen 4 |

All routes export `maxDuration = 60` (Vercel Pro). AI routes return `X-AI-Provider: gemini-fallback` header when fallback is used.

**API Route Security Pattern** (enforced on every route):
1. **Validate** — Zod schema from `lib/validation.ts`
2. **Authenticate** — `getUser()` from `lib/supabase-server.ts` (never `getSession()`)
3. **Rate limit** — `checkRateLimit(userId)` via Upstash Redis (20 req/min sliding window)
4. **Check credits** — pre-flight SELECT on `credits_remaining` (no deduction yet)
5. **Execute** — AI/external call (primary provider, then fallback on failure)
6. **Deduct credits** — atomic `deduct_credits` RPC only after successful execution

### AI Model Configuration (`lib/ai/config.ts`)

| Task | Model | Max Tokens | Temperature |
|------|-------|-----------|-------------|
| Research | Claude Haiku 4.5 | 2,000 | 0.7 |
| Content generation | Claude Sonnet 4.6 | 4,000 | 0.7 |
| SEO | Claude Haiku 4.5 | 500 | 0.5 |
| Image prompt | Claude Haiku 4.5 | 300 | 0.8 |
| Image analysis | Claude Haiku 4.5 | 500 | 0.3 |

**Image generation models** (tier-based):
- Starter: FLUX Schnell ($0.003/image)
- Pro: FLUX Dev ($0.005/image)
- Agency: FLUX Pro ($0.05/image)
- Text-in-Image: Ideogram v2 ($0.08/image)
- Fallback: Stable Diffusion XL ($0.01/image)

**Fallback provider**: Google Gemini 2.5 Flash (`lib/ai/gemini.ts`) — activated when Claude models fail or API usage is exhausted. Same `LANGUAGE_MAP` and prompt structure as primary providers.

### Input Validation (`lib/validation.ts`)
All POST payloads validated with Zod before processing. All schemas use `.max()` to prevent payload bombing.

| Schema | Validates |
|--------|----------|
| `researchSchema` | topic (3–200 chars), config (audience, length), language |
| `generateSchema` | research object (title, summary, outline, keyPoints, keywords), context, language |
| `optimizeSchema` | content (1–50,000 chars), keyword, instructions |
| `ideasSchema` | niche (3–100 chars) |
| `imageSchema` | prompt (10–500 chars) |
| `imageGenerationSchema` | blogTitle, blogExcerpt |
| `draftSchema` | topic, researchData (summary, keyPoints, sources), config (audience, tone, style, length) |
| `publishSchema` | title, content (up to 500KB), status, scheduledAt, metaDescription, settings |
| `publishTestSchema` | platform enum, credentials object |
| `refreshAuditSchema` | connectionId (UUID), maxPosts (1–50, default 5) |
| `LANGUAGE_ENUM` | one of: `en`, `es`, `fr`, `de`, `pt-br`, `hi` (default: `en`) |
| `imagenSchema` | prompt (5–2,000 chars), aspectRatio (5 options), numberOfImages (1–4), negativePrompt (max 1,000), model (standard/fast) |

### Database (Supabase)
**Core tables**: `profiles`, `drafts`, `connections`, `workspaces`, `purchases`, `publish_history`

**Row Level Security** (RLS) on all tables — every query scoped to authenticated `user_id`.

**Atomic RPC functions** (`SECURITY DEFINER`):
- `deduct_credits(p_user_id, p_amount)` — `WHERE credits_remaining >= p_amount` (fails atomically if insufficient)
- `add_credits(p_user_id, p_amount)` — adds credits for top-up purchases

**Migrations** (`supabase/migrations/`):
- `v3_multilingual_and_ltd.sql` — multilingual support + LTD features
- `v4_security_fixes.sql` — security hardening
- `v5_atomic_deduct_credits.sql` — atomic credit deduction RPC

**Real-time subscriptions**: `drafts` and `workspaces` tables — auto-refreshes workspace context and dashboard data on any change.

### Authentication (`middleware.ts`)
- Middleware enforces auth on `/dashboard/*` and `/editor/*` routes
- Redirects unauthenticated users to `/login` (preserves redirect path in query params for post-login navigation)
- Redirects authenticated users away from `/login`, `/signup`, `/forgot-password`, `/reset-password`
- Uses Supabase SSR cookie handling (get/set/remove)
- Always `getUser()` for identity verification — never `getSession()` (prevents JWT spoofing)

### Credential Encryption (`lib/crypto.ts`)
- **Algorithm**: AES-256-GCM (authenticated encryption)
- **Key derivation**: `scryptSync()` with salt from `CREDENTIALS_SALT` env var
- **IV**: 16 random bytes per encryption (unique every time)
- **Auth tag**: prevents tampering, validated during decryption
- **Storage format**: `{iv}:{authTag}:{ciphertext}` all in hex
- **Env vars**: `CREDENTIALS_ENCRYPTION_KEY` + `CREDENTIALS_SALT` — throws if missing (no fallback)
- Used for all platform credentials before database insert, decrypted on read

### Rate Limiting (`lib/rate-limit.ts`)
- **Backend**: Upstash Redis (REST API)
- **Algorithm**: Sliding window — 20 requests/minute per user
- **Lazy initialization**: `getRatelimiter()` creates instance on first call (prevents build-time failures when env vars aren't set)
- **Graceful degradation**: returns `{ allowed: true, remaining: 999 }` if Upstash is not configured (development mode)

### Security Headers (`next.config.ts`)
- **CSP**: restricts scripts to `self` + `unsafe-inline`; fonts from Google; images from Supabase/Replicate; connects to Anthropic/Replicate APIs
- **X-Frame-Options**: `DENY` (prevents clickjacking)
- **X-Content-Type-Options**: `nosniff`
- **X-XSS-Protection**: enabled
- **Referrer-Policy**: `strict-origin-when-cross-origin`
- **Permissions-Policy**: denies camera, microphone, geolocation

### State Management
| Layer | Tool | Scope |
|-------|------|-------|
| Wizard flow | Zustand with `persist` middleware | Survives page refresh — `lib/store/wizard-store.ts` |
| Dashboard | React Context | `lib/dashboard-context.tsx` — user, profile, drafts |
| Workspaces | React Context | `lib/workspace-context.tsx` — CRUD, analytics, real-time |
| Server data | TanStack React Query | Caching, revalidation, optimistic updates |
| Supabase client | `lib/supabase-client.ts` | Browser-side — public ANON_KEY |
| Supabase server | `lib/supabase-server.ts` | Server-side — SSR cookie handling, `getUser()` |

---

## 5. Pages & Routes
Route protection enforced by `middleware.ts` — `/dashboard/*` and `/editor/*` require authentication. Unauthenticated users redirected to `/login` with return path preserved. Authenticated users redirected away from login/signup pages.

### Public Pages (no auth)
| Route | Purpose |
|-------|---------|
| `/` | Landing page (primary) |
| `/landing-v2` | Alternative landing page (A/B testing) |
| `/pricing` | Pricing tiers, comparison table, LTD badges |
| `/features` | Feature showcase |
| `/how-it-works` | Product walkthrough |
| `/about` | About the product |
| `/blog` | Company blog |
| `/docs` | Documentation |
| `/faq` | Frequently asked questions |
| `/contact` | Contact form |
| `/compare` | Competitor comparison |
| `/alternatives` | Alternative tools comparison |
| `/changelog` | Product updates |
| `/careers` | Job listings |
| `/tools/headline-generator` | Free SEO headline tool (no auth, no credits) |

### Auth Pages
| Route | Purpose |
|-------|---------|
| `/login` | User login (redirects to `/dashboard` if already authenticated) |
| `/signup` | New user registration (redirects to `/dashboard` if already authenticated) |
| `/trial` | $1 trial signup flow |
| `/auth/callback` | Supabase Auth OAuth/magic link callback handler |
| `/auth/auth-code-error` | Auth error display (invalid/expired codes) |

### Dashboard Pages (auth required — `/dashboard/*`)
| Route | Purpose |
|-------|---------|
| `/dashboard` | Main overview — stats, recent drafts, quick actions, sidebar widgets |
| `/dashboard/analytics` | Content performance analytics with charts |
| `/dashboard/calendar` | Content calendar |
| `/dashboard/connections` | Platform connections management (8 platforms, test/configure/disconnect) |
| `/dashboard/content` | Content library — full blog table with filters, search, bulk actions |
| `/dashboard/new` | Content creation wizard (5 steps) — accepts `?topic=` and `?workspace=` params |
| `/dashboard/qa` | Quality assurance — content audit and refresh |
| `/dashboard/research` | Research tools |
| `/dashboard/settings` | Account settings, billing (`?tab=billing`), purchase history |
| `/dashboard/team` | Team management (Pro/Agency tiers) |
| `/dashboard/dev/imagen` | Developer Imagen 4 asset generation tool (internal) |

### Other Protected Pages (auth required)
| Route | Purpose |
|-------|---------|
| `/editor/[id]` | Rich text editor — dynamic route per draft ID |
| `/payment/success` | Post-payment — confetti, new credit balance, CTAs |
| `/payment/failure` | Payment error — common issues, retry, support link |

### Legal Pages (no auth)
| Route | Purpose |
|-------|---------|
| `/terms` | Terms of service |
| `/privacy` | Privacy policy |
| `/cookies` | Cookie policy |
| `/unsubscribe` | Email unsubscribe |

---

## 6. Roadmap

### Completed
- [x] **Content Creation Wizard** — 5-step flow (Topic → Research → Preview → Templates → Publish) with real-time progress, credit estimation, and URL pre-fill support
- [x] **AI Pipeline** — Multi-provider orchestration: Claude Haiku 4.5 (research), Claude Sonnet 4.6 (writing), FLUX/Ideogram (images), Gemini 2.5 Flash (fallback)
- [x] **Blog Templates** — 24 templates across 4 categories with accent color, font pairing customization, and AI-powered recommendations
- [x] **Multi-Platform Publishing** — 6 bridges (WordPress, Ghost, Medium, Webflow, LinkedIn, Twitter) with encrypted credentials, connection testing, and publish history
- [x] **Rich Text Editor** — Tiptap v2 with autosave, slash commands, AI blocks, bubble/floating menus, SEO sidebar, quality scoring, and multi-platform publish dialog
- [x] **Credit System** — Atomic `deduct_credits`/`add_credits` RPC, credit meter with thresholds, top-up packs via Dodo Payments, purchase confirmation emails
- [x] **Multi-Workspace** — Isolated content spaces with CRUD, analytics, real-time Supabase subscriptions, workspace switcher, tier-based limits
- [x] **Multilingual Content** — 6 languages with native AI generation, language-specific prompt engineering (PT-BR/PT-PT, Sie/du, tu/vous, Devanagari)
- [x] **Dashboard** — Stats overview, recent drafts, quick actions, analytics charts, AI insights, goals progress, activity feed, onboarding checklist
- [x] **SEO Tools** — Real-time analysis (Flesch-Kincaid, keyword density), AI auto-fix, quality scoring, content refresh/audit (free), headline generator
- [x] **Security Audit** — Atomic credits, 10s fetch timeouts, AES-256-GCM encryption, lazy env init, HMAC webhook verification, CSP headers, `getUser()` auth
- [x] **Dark Mode Redesign** — Full dark-first design with CSS custom property system (`--bg: #08090D`, `--surface: #0F1219`, `--ink: #E8EAF0`), glassmorphism utilities (`.glass`, `.glass-card`), glow effects (`.glow-red`, `.glow-teal`), Tiptap prose overrides, and hardcoded color fixes across 15+ components
- [x] **Imagen 4 Developer Tool** — Internal asset generation via Google Imagen 4 (standard + fast models), developer UI at `/dashboard/dev/imagen`, auth + rate limiting, validation schema, no credit deduction

### Next Up

**Security**:
- [ ] Wire credential encryption into publish flow — ensure `encryptCredentials()` is called on every credential save path
- [ ] Webhook rate limiting — add Upstash rate limit to `/api/webhooks/dodo` to prevent replay attacks
- [ ] Request payload size limits — enforce max body size on all POST routes to prevent abuse

**UX Improvements**:
- [ ] Dashboard loading skeletons — replace blank states with skeleton UI while data loads
- [ ] Retry mechanism on failed generation — auto-retry with exponential backoff when AI provider returns 5xx
- [ ] Autosave indicator in editor — visible "Saving..." / "Saved" status beyond the toolbar badge
- [ ] Destructive action confirmation dialogs — confirm before deleting drafts, workspaces, or connections
- [ ] Mobile-responsive dashboard tables — responsive blog table and connections grid for small screens

**Architecture**:
- [ ] Standardize API error response format — consistent `{ error: string, code: string }` shape across all routes

### Testing & CI
- [ ] **Webhook handler tests** — verify HMAC signature validation, payment path routing, credit addition
- [ ] **Credit system tests** — atomic deduction, insufficient balance handling, `calculatePostCost()` edge cases
- [ ] **Crypto round-trip tests** — encrypt → decrypt cycle for all credential shapes, invalid key handling
- [ ] **Publish bridge tests** — mock API responses for all 6 platforms, timeout behavior, error parsing
- [ ] **GitHub Actions CI pipeline** — lint + type-check + test on every PR
- [ ] **Pre-commit hooks** — lint + test gate before commits (Husky + lint-staged)

### Future Features
- [ ] Content scheduling — publish at a specific date/time via calendar picker (Step 5 UI already supports it)
- [ ] A/B headline testing — generate multiple headline variants, track click-through performance
- [ ] Post-publish analytics — track content performance after publishing (views, engagement, SEO ranking)
- [ ] Content repurposing — AI-powered conversion from blog post → LinkedIn post, newsletter, Twitter thread
- [ ] Brand voice training — custom AI fine-tuning on user's existing content for consistent tone
- [ ] API access — REST API for enterprise users to integrate content generation into their workflows
- [ ] White-label dashboard — agency tier feature to rebrand the dashboard for client-facing use
- [ ] Browser extension — quick content capture and topic saving from any webpage
- [ ] WordPress plugin — direct integration for publishing without API credentials
- [ ] Content collaboration — comments, suggestions, and approval workflows for team content review
