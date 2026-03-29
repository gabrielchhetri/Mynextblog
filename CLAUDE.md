# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**MyNextBlog** — an AI-powered SaaS platform for automated blog content creation, research, and multi-platform publishing.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

Tests use Vitest: `npm run test`

## Architecture

### Stack
- **Framework**: Next.js (App Router) + TypeScript strict mode
- **UI**: React 19, Radix UI / shadcn/ui (new-york style), Tailwind CSS v4
- **State**: Zustand (wizard flow) + React Context (`lib/dashboard-context.tsx`, `lib/workspace-context.tsx`)
- **Server state**: TanStack React Query
- **Editor**: Tiptap v2 with custom extensions (`components/editor/extensions/`)
- **Database**: Supabase (Postgres + RLS + real-time subscriptions)
- **Auth**: Supabase Auth

### AI Integrations
- **Research**: Gemini 3.1 Flash (primary) → Claude Haiku 4.5 (fallback) — `lib/ai/gemini.ts`, `lib/ai/anthropic.ts`
- **Content generation**: Claude Sonnet 4.6 (primary) → GPT-5.4 (fallback) → Gemini 3.1 Flash (backup) — `lib/ai/anthropic.ts`, `lib/ai/openai.ts`, `lib/ai/gemini.ts`
- **SEO optimization**: Gemini 3.1 Flash (primary) → Claude Haiku 4.5 (fallback) — `lib/ai/gemini.ts`, `lib/ai/anthropic.ts`
- **Editor regeneration**: Dynamic routing by edit scope — small edits → Gemini 3.1 Flash, section rewrite → GPT-5.4, full rewrite → Claude Sonnet 4.6
- **Image generation (no text)**: FLUX (Replicate) — `lib/ai/replicate.ts`
- **Image generation (with text)**: Ideogram v2 (Replicate) — `lib/ai/replicate.ts`
- **Orchestration**: `lib/ai/pipeline.ts`
- **Model config**: `lib/ai/config.ts` — centralized model IDs, temperatures, max tokens

When adding AI features, use `claude-sonnet-4-6` (or newer) for Claude model IDs — do not use `claude-3-7-sonnet-latest`.

### Key `lib/` Modules
| Module | Purpose |
|---|---|
| `supabase-client.ts` | Client-side Supabase instance |
| `supabase-server.ts` | Server-side Supabase (SSR) |
| `pricing.ts` | Credit costs (`CREDIT_COSTS`), tier limits, `calculatePostCost()` |
| `validation.ts` | Zod schemas for all API inputs |
| `crypto.ts` | AES-256-GCM credential encryption (encrypt before DB, decrypt on read) |
| `ai/pipeline.ts` | Multi-provider content orchestration (Gemini research -> Sonnet draft -> GPT fallback -> Replicate images) |
| `ai/openai.ts` | GPT-5.4 provider (writing fallback, section rewrites) |
| `ai/config.ts` | AI model parameters — model IDs, temperatures, max tokens, cost estimates |
| `publish/*-bridge.ts` | Platform publishing (WordPress, Ghost, Medium, Webflow, LinkedIn, Twitter) |
| `templates/registry.ts` | 24 blog template definitions with customization (accent color, font pairing) |
| `resend.ts` | Transactional email |
| `dodo-payments.ts` | Dodo Payments (LTD purchases & subscriptions) |
| `tier-limits.ts` | Centralized feature gating per tier (workspaces, brand voices, bulk gen, image model) |

### API Routes (`app/api/`)
All routes run on Vercel Pro with `maxDuration: 60`.
- `ai/generate` — full post creation (Claude)
- `ai/draft` — research + writing pipeline
- `ai/research` — topic research (Claude Haiku, Gemini fallback)
- `ai/ideas` — content ideas
- `ai/optimize` — SEO optimization
- `ai/image` — image generation (Replicate)
- `publish` — dispatch to platform bridges
- `publish/test` — connection test for platforms
- `hot-topics` — trending topic lookup
- `refresh/audit` — content refresh/audit
- `webhooks/dodo` — payment webhook

### Credit System
Costs defined in `lib/pricing.ts` (`CREDIT_COSTS`):
- **Research**: 2 credits
- **Writing**: 8 credits
- **Image**: 3 credits per image
- **SEO**: 1 credit
- **Optimize**: 1 credit
- **Ideas**: 1 credit
- **Section regeneration**: 2 credits
- **Full post** (`calculatePostCost(1)`): 14 credits (research + writing + 1 image + SEO)

Lifetime credits by tier: trial=17, starter=150, pro=500, agency=1500. There is no free tier — users must purchase a plan. Credits never expire and don't refresh monthly. Users buy credit packs when they run out.

Credit deduction uses the atomic `deduct_credits` RPC (`WHERE credits_remaining >= p_amount`) to prevent race conditions. Credit addition uses the `add_credits` RPC. On paid-tier upgrades (e.g. Starter → Pro), new credits are ADDED on top of existing balance. From trial/no-plan → paid tier, credits are SET (trial credits don't carry over).

### Database
Migrations live in `supabase/migrations/`. Core tables: `profiles`, `drafts`, `connections`. All tables use RLS — always use the server-side Supabase client (`supabase-server.ts`) in API routes and server components. Atomic operations (`deduct_credits`, `add_credits`, `set_ltd_tier`) use `SECURITY DEFINER` functions.

### Multilingual Support
6 languages: EN, ES, FR, DE, PT-BR, HI. AI prompts are written per-locale for natural output — do not use translation layers on top of AI-generated text.

### Path Alias
`@/*` maps to the project root (`MyNextBlog/`).

## Security

### Headers & Transport
Security headers configured in `next.config.ts`: CSP, X-Frame-Options (DENY), X-Content-Type-Options, Referrer-Policy, Permissions-Policy.

### Authentication
Middleware (`middleware.ts`) enforces auth on `/dashboard/*` routes. Always use `getUser()` — never `getSession()` — to verify identity (prevents JWT spoofing).

### Rate Limiting
Upstash Redis sliding window: 20 requests/minute per user on all AI routes. Configured via `@upstash/ratelimit`.

### Credential Encryption
Platform credentials (WordPress, Ghost, etc.) encrypted with AES-256-GCM via `lib/crypto.ts`. Requires `CREDENTIALS_ENCRYPTION_KEY` and `CREDENTIALS_SALT` env vars — no fallback values. Encrypt before database insert, decrypt on read.

### Input Validation
All POST routes validate payloads with Zod schemas from `lib/validation.ts`. Reject invalid input before any processing.

### Webhook Verification
Dodo payment webhook (`api/webhooks/dodo`) uses HMAC-SHA256 with `timingSafeEqual` to prevent timing attacks. Requires `DODO_WEBHOOK_SECRET`.

### API Route Security Pattern
Every API route should follow this order:
1. **Validate** input (Zod schema)
2. **Authenticate** user (`getUser()`)
3. **Rate limit** (Upstash)
4. **Check credits** (pre-check `credits_remaining`)
5. **Execute** AI/external call
6. **Deduct credits** (atomic `deduct_credits` RPC)

### Fetch Timeouts
All publish bridges use `AbortSignal.timeout(10_000)` on external API calls. Never use bare `fetch()` without a timeout when calling external services.

### Env Var Safety
AI clients (`lib/ai/anthropic.ts`, `lib/ai/openai.ts`, `lib/ai/gemini.ts`) are lazy-initialized — env vars checked at request time, not import time. This prevents build-time crashes when env vars aren't available.

## Advanced Features

### AI Pipeline (`lib/ai/pipeline.ts`)
Multi-provider orchestration with cost-optimized routing:
- Research: Gemini 3.1 Flash (primary) → Claude Haiku (fallback)
- Writing: Claude Sonnet 4.6 (primary) → GPT-5.4 (fallback) → Gemini 3.1 Flash (backup)
- Images: FLUX via Replicate
- SEO: Gemini 3.1 Flash (primary) → Claude Haiku (fallback)

### Editor Regeneration (`api/ai/optimize`)
Dynamic model routing based on content size:
- Small edits (< 500 chars) → Gemini 3.1 Flash (cheap + fast)
- Section rewrite (500-3000 chars) → GPT-5.4 (good quality)
- Full rewrite (> 3000 chars) → Claude Sonnet 4.6 (highest quality)

### Content Refresh/Audit (`api/refresh/audit`)
AI-powered staleness detection: analyzes existing content for outdated information, SEO issues, and readability. Returns actionable recommendations. No credit cost.

### SEO Optimization (`api/ai/optimize`)
Generates meta descriptions, analyzes keyword density, calculates readability scores. Costs 1 credit.

### Blog Templates (`lib/templates/registry.ts`)
24 templates with customization options: accent color (hex), font pairing (sans/serif/mono). Template ID stored in wizard config (`selectedTemplateId`).

### Content Length System
Three content lengths configured in wizard: Quick (~800 words), Standard (~1500 words), Comprehensive (~2500 words).

### Feature Gating (`lib/tier-limits.ts`)
Centralized tier-based feature limits — single source of truth. Key limits:
- **Starter**: 2 workspaces, 1 user, 0 brand voices, FLUX Schnell images
- **Pro**: 5 workspaces, 5 users, 3 brand voices, 5 bulk posts, FLUX Dev images
- **Agency**: 25 workspaces, 25 users, 10 brand voices, 25 bulk posts, FLUX Pro images
Helper functions: `getTierLimits()`, `canCreateWorkspace()`, `hasBrandVoice()`, `hasBulkGeneration()`.

### Multi-Workspace (`lib/workspace-context.tsx`)
Users can create isolated content workspaces. Each workspace has its own drafts and settings. Creation is gated by `canCreateWorkspace()` from `lib/tier-limits.ts`.

### Payments (`lib/dodo-payments.ts`)
Dodo Payments handles LTD (lifetime deal) purchases and credit top-ups. Webhook-driven credit provisioning via `api/webhooks/dodo`. Tiers: trial ($1), starter ($39), pro ($79), agency ($149). No free tier. Credit packs: 30 ($9), 80 ($19), 200 ($39), 500 ($79).

### Webhook Payment Flows (`api/webhooks/dodo`)
Three distinct flows:
1. **Trial**: SET credits to 17 (fresh start), set 7-day expiry. Trial is a separate limited plan — NOT a subscription tier. Trial credits do NOT carry over to paid plans.
2. **Credit top-up**: ADD credits via `add_credits` RPC
3. **LTD purchase**: If coming from trial/no-plan → SET credits (clean start). If upgrading between paid tiers (e.g. Starter → Pro) → ADD credits on top (stack).

### Publishing (`lib/publish/*-bridge.ts`)
6 platforms: WordPress (REST API), Ghost (Admin API), Medium (API), Webflow (CMS API), LinkedIn (Share API), Twitter (v2 API). Each bridge supports connection testing and content publishing with encrypted credentials and 10s fetch timeouts.

### Smart Suggestions (`components/wizard/step-1-topic.tsx`)
AI-powered topic suggestions with 500ms debounce. Triggers after 5+ characters of input.

## Conventions

### API Routes
- Export `maxDuration = 60` on every route that calls external APIs or AI providers.
- Use `createServerClient` from `lib/supabase-server.ts` for all database operations.
- Return `NextResponse.json()` with appropriate HTTP status codes.
- Error responses: `{ error: string }` with 4xx/5xx status.

### AI Response Parsing
Strip markdown fences from AI output: `replace(/```html\n?/g, '').replace(/```\n?$/g, '')`.

### State Management
- **Wizard flow**: Zustand store with `persist` middleware (`lib/store/wizard-store.ts`) — survives page refresh.
- **Dashboard/Workspace**: React Context (`lib/dashboard-context.tsx`, `lib/workspace-context.tsx`).
- **Server data**: TanStack React Query for caching and revalidation.

### Naming
- PascalCase for component files (`Step1Topic.tsx`), kebab-case for utility files (`wizard-store.ts`).
- Use `@/` path alias for all imports. Prefer named exports except for page/layout components.

## Do NOT

- Use `claude-3-7-sonnet-latest` or older model IDs — use `claude-sonnet-4-6` or newer
- Use `getSession()` for auth checks — use `getUser()` (prevents JWT spoofing)
- Call `process.env.*` at module top level for API keys — use lazy initialization
- Use `|| ""` fallback for required env vars — throw if missing
- Store platform credentials unencrypted — use `lib/crypto.ts`
- Deduct credits with SELECT-then-UPDATE — use atomic `deduct_credits` RPC
- Replace credits on tier upgrades — always ADD on top with `add_credits` RPC
- Use `Infinity` for tier limits — all tiers have concrete numeric limits (see `lib/tier-limits.ts`)
- Return stack traces or raw error objects to the client
- Add translation layers on top of AI-generated multilingual text
- Skip `maxDuration = 60` on routes that call external APIs
- Use `fetch()` without `AbortSignal.timeout()` in publish bridges

## Environment Variables

See `env_template` for the full list.

**Supabase**:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`

**AI Providers**:
- `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `REPLICATE_API_TOKEN`

**Payments**:
- `DODO_PAYMENTS_API_KEY`, `DODO_WEBHOOK_SECRET`

**Security**:
- `CREDENTIALS_ENCRYPTION_KEY`, `CREDENTIALS_SALT`
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

**App**:
- `NEXT_PUBLIC_APP_URL`
