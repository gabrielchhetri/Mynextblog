# MyNextBlog V1 — Comprehensive Project Audit
**Date:** February 27, 2026
**Last reviewed:** March 7, 2026
**Goal:** Launch a production-ready AI content automation SaaS with LTD monetization, targeting bloggers, niche site builders, and agencies.

> **Note:** This audit was originally written on Feb 27. Items marked with ✅ **RESOLVED** have been fixed since the audit date. See inline resolution notes.

---

## Severity Legend
- 🔴 **CRITICAL** — Blocks launch or causes data loss / security breach
- 🟠 **HIGH** — Must fix before launch; significant risk
- 🟡 **MEDIUM** — Should fix soon; degrades reliability or UX
- 🟢 **LOW** — Nice to fix; polish and best practice
- ✅ **GOOD** — Solid, no action needed

---

## 1. Project Plan & Architecture

### What's Working
✅ Clear MVP scope with a well-defined feature set (research → write → image → SEO → publish).
✅ Multi-model AI pipeline is architecturally sound — Haiku for cheap tasks, Sonnet for quality output, FLUX for images.
✅ Next.js App Router with Supabase is a strong, modern foundation.
✅ Credit-based system is clean and easy to reason about vs. complex subscription metering.
✅ LTD pricing strategy is well-differentiated from subscription competitors.
✅ Imagen 4 developer tool added (`lib/ai/imagen.ts`, `/api/ai/imagen`, `/dashboard/dev/imagen`) — follows security patterns (auth + rate limiting + Zod validation), no credit deduction (internal tool). Config in `lib/ai/config.ts`, schema in `lib/validation.ts`.

### Issues

🟠 **Model ID Mismatch** — `anthropic.ts` uses the hardcoded string `"claude-3-7-sonnet-latest"`, but documentation and `config.ts` reference `claude-sonnet-4-6`. The pipeline.ts docblock also mentions "Claude 3.7/4.5 Sonnet." Standardize to one model ID across all files.
> ✅ **RESOLVED** — Standardized to `claude-sonnet-4-6` across all files. CLAUDE.md explicitly documents "Do NOT use `claude-3-7-sonnet-latest`".

🟡 **Pipeline.ts Has a Mock Image** — The image generation step in `lib/ai/pipeline.ts` hardcodes a placeholder Unsplash URL (`https://images.unsplash.com/photo-...`) instead of calling Replicate. This means the wizard pipeline does not actually generate images end-to-end.

🟡 **Two Parallel Credit Systems** — `usage-tracker.ts` implements a per-month limit system (posts/images/research buckets), while `schema.sql` v2 and the API routes use a `credits_remaining` field on the profiles table with an RPC `deduct_credits`. Only one should be authoritative. The legacy tracker appears mostly dead but adds confusion.

🟢 **Gemini API Key Not Reflected in Docs** — The `lib/ai/gemini.ts` (research model) is listed as `getResearchModel()` using Gemini 2.5, but `config.ts` lists the research model as Claude Haiku. Clarify which model does what in the pipeline and ensure the docs match the code.

---

## 2. Database

### What's Working
✅ RLS is enabled on all main tables.
✅ `deduct_credits` stored procedure uses `SECURITY DEFINER` correctly to prevent race conditions.
✅ Teams/clients schema for agency tier is in place.
✅ Foreign keys with `ON DELETE CASCADE` are consistently applied.

### Issues

🔴 **Missing RLS SELECT Policy on `usage_limits`** — Documented in `fix_permissions.sql`: users cannot read their own usage data, causing the app to show 0 credits. This fix must be applied if not already done:
```sql
CREATE POLICY "Users can view own usage limits"
ON usage_limits FOR SELECT USING (auth.uid() = user_id);
```

🟠 **Multiple Conflicting Schema Files** — The repo contains `schema.sql`, `supabase_schema_v2.sql`, `supabase_schema_add_content.sql`, `supabase_schema_connections.sql`, `blog-schema.sql`, and `competitors-schema.sql`. There is no `/supabase/migrations/` folder. There is no single source of truth for the database schema, making deployments and onboarding error-prone.
**Action:** Consolidate into versioned migration files under `/supabase/migrations/`.
> ✅ **RESOLVED** — Migrations now live in `supabase/migrations/` (v3, v4, v5).

🟠 **`connections` Table Allows Only `wordpress` and `medium`** — The check constraint in `supabase_schema_connections.sql` is `CHECK (platform IN ('wordpress', 'medium'))`, but the codebase has bridges for Ghost, LinkedIn, Twitter/X, Webflow, and Medium. Adding any of these will throw a database error at runtime.

🟡 **No Credit Transaction Audit Log** — Credits are modified directly on the `profiles.credits_remaining` column with no audit trail. If a webhook fails mid-process or there's a bug, there's no way to reconstruct what happened. Consider a `credit_transactions` table.

🟡 **`deduct_credits` Is Not Idempotent** — If the same API request is retried (e.g., due to a network timeout), credits will be deducted twice. There is no idempotency key or transaction ID check.

🟢 **No Database Indexes on `connections`** — The connections table is missing indexes on `user_id` for fast lookup.

---

## 3. Authentication

### What's Working
✅ Middleware correctly gates `/dashboard` and `/editor` for logged-out users.
✅ Auth pages redirect logged-in users away.
✅ `redirectTo` parameter is preserved through the login flow.
✅ `router.refresh()` is called after login to force middleware re-evaluation — this is the correct pattern.
✅ Google OAuth is implemented.

### Issues

🟠 **No Server-Side Auth Guard in Dashboard Layout** — `app/dashboard/layout.tsx` wraps children in `<DashboardProvider>` with no server-side auth check. The middleware is the only protection. If middleware is misconfigured or bypassed (e.g., a direct API call), there's no fallback.
**Action:** Add a server-side `getUser()` check in the layout and redirect if no session.

🟡 **No Rate Limiting on Login** — The `/login` route and Supabase `signInWithPassword` have no brute-force protection. Supabase has built-in rate limiting but it should be verified as enabled in your project settings.

🟡 **No Email Verification Enforcement** — There is no visible check that prevents users with unverified emails from accessing the dashboard. This should be enforced if Supabase email verification is enabled.

🟢 **Google OAuth Redirect URL** — Ensure the OAuth callback URL is set in both Supabase and Google Cloud Console for all environments (localhost, staging, production). This is a common deployment gotcha.

---

## 4. Security

### Issues

🔴 **Webhook Signature Verification Is Commented Out** — In `app/api/webhooks/dodo/route.ts`, the Dodo signature verification is explicitly commented out with `// Verify webhook signature (add this in production)`. Without this, any attacker can POST a fake `payment.success` event to your webhook endpoint and grant themselves unlimited credits.
**Action:** Implement Dodo's signature verification before launch. This is a P0.
> ✅ **RESOLVED** — HMAC-SHA256 signature verification with `timingSafeEqual()` + UUID validation now implemented in the webhook handler.

🔴 **Image Generation API Has No Auth Check** — `app/api/ai/image/route.ts` accepts POST requests with no user authentication and no credit deduction. Any unauthenticated user (or bot) can call this endpoint and generate images at your cost via Replicate.
**Action:** Add `supabase.auth.getUser()` and credit deduction, matching the pattern in the generate and research routes.

🟠 **No HTTP Security Headers** — `next.config.ts` is effectively empty. There are no security headers configured:
- No `Content-Security-Policy` (XSS protection)
- No `X-Frame-Options` (clickjacking protection)
- No `Strict-Transport-Security` (HTTPS enforcement)
- No `X-Content-Type-Options`

**Action:** Add a `headers()` function to `next.config.ts`.
> ✅ **RESOLVED** — Security headers now configured in `next.config.ts`: CSP, X-Frame-Options (DENY), X-Content-Type-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy.

🟠 **WordPress Credentials Stored as Plaintext JSON** — The `connections` table stores credentials as a `jsonb` column, meaning API keys and application passwords are stored unencrypted in Supabase. If the database is compromised, all connected WordPress credentials are exposed.
**Action:** Encrypt credentials at the application layer before storage, or use Supabase Vault.
> ✅ **RESOLVED** — All platform credentials now encrypted with AES-256-GCM via `lib/crypto.ts` before database storage, decrypted on read.

🟠 **Production Debug File Logging** — `app/api/ai/research/route.ts` uses `require('fs').appendFileSync()` to write debug logs to disk in production. This uses forbidden CommonJS `require()` imports (already flagged by ESLint), pollutes the server filesystem, and could expose sensitive user prompts in log files.
**Action:** Remove all `fs.appendFileSync` debug code. Use proper structured logging (e.g., `console.log` with a log aggregator like Axiom or Logtail).

🟡 **`STRIPE_SECRET_KEY` in env_template but Stripe is Not Used** — The env template references Stripe, but the payment integration is Dodo Payments. This could cause confusion during deployment. Also, `REPLICATE_API_TOKEN` and `RESEND_API_KEY` are missing from the env template entirely, meaning deployments will fail silently.

🟡 **`any` Types Throughout the Codebase** — ESLint reports over 15 instances of `@typescript-eslint/no-explicit-any` across API routes and pages. While not a direct security risk, this disables TypeScript's safety guarantees at critical points (webhook handlers, API responses).

---

## 5. Frontend

### What's Working
✅ Block-based Tiptap editor is a strong implementation choice.
✅ Framer Motion and GSAP animations are in place for a premium feel.
✅ Radix UI + shadcn/ui component library is consistently used.
✅ Full marketing site (landing, pricing, FAQ, blog, changelog, etc.) is complete.
✅ Responsive design patterns are applied throughout.
✅ **Dark-first redesign completed** — All CSS custom properties in `app/globals.css` now default to dark values (`--bg: #08090D`, `--surface: #0F1219`, `--ink: #E8EAF0`). Glassmorphism utilities (`.glass`, `.glass-card`, `.glass-hover`) and glow effects (`.glow-red`, `.glow-teal`, `.glow-primary`) added. Hardcoded hex colors (`#E8321A`, `#00E396`, `#e5e7eb`, etc.) replaced with CSS variable classes across 15+ components. Tiptap prose overrides added for dark mode editor rendering. Old `.dark` and `.dashboard-theme` CSS classes removed.

### Issues

🔴 **Build Fails** — `build_errors.txt` confirms the project does not compile:
```
Type error: Module '"@/lib/comparison-types"' has no exported member 'Competitor'.
```
This must be fixed before any production deployment.

🟠 **Many Unescaped Entity Lint Errors** — `lint_errors_final.txt` shows dozens of `react/no-unescaped-entities` errors across `about/page.tsx`, `careers/page.tsx`, `contact/page.tsx`, and others. These will cause the ESLint-gated CI/CD to fail.

🟡 **Analytics "Custom Reports" Tab Is a Placeholder** — The Reports tab in the analytics page shows a "Coming Soon" empty state. If this is customer-facing at launch, it should either be removed from the tab bar or clearly marked as a roadmap item in the UI.

🟡 **No Error Boundaries** — There are no visible React Error Boundaries around dashboard sections. If a component throws (e.g., a failed Supabase fetch), the entire dashboard will go blank. Wrap major sections in error boundaries with friendly fallback UIs.

🟡 **No Loading Skeleton States** — Async data-fetching components should show skeleton loaders rather than blank sections while data loads, especially for the content list and analytics dashboard.

🟢 **Hardcoded Testimonial Avatars** — Login page references `/images/testimonials/alex.png` etc. Ensure these assets exist in `public/`, otherwise Next.js `<Image>` will throw a 404.

---

## 6. Backend & API

### What's Working
✅ Auth checks on all protected routes (generate, research, publish).
✅ Credit deduction happens before the expensive AI call (correct ordering).
✅ `maxDuration = 60` is set on the generate route to handle long AI responses.
✅ Platform bridges (WordPress, Ghost, LinkedIn, Webflow, Twitter) are well-structured as classes.

### Issues

🔴 *(See Security: Image API has no auth — listed above)*

🟠 **Dodo Product IDs Are Placeholders** — `lib/dodo-payments.ts` uses placeholder product IDs like `prod_trial_1`, `prod_starter_59`, `prod_agency_149`. These need to be replaced with real Dodo product IDs before payments can actually process.

🟠 **Agency Price Mismatch** — The Agency plan is priced at `$199` in `pricing.ts` and all documentation, but `dodo-payments.ts` still has `prod_agency_149` (suggesting $149). This means the checkout flow may charge the wrong amount.
> ✅ **RESOLVED** — `dodo-payments.ts` now uses `prod_agency_199` and imports prices directly from `PRICING_TIERS` in `lib/pricing.ts`.

🟡 **No API Rate Limiting** — None of the API routes implement rate limiting. A malicious user with a valid session could rapidly call `/api/ai/research` or `/api/ai/generate` in parallel, exhausting credits faster than the credit check can block them (race condition on `deduct_credits`).
> ✅ **RESOLVED** — Upstash Redis sliding window rate limiting (20 req/min per user) now implemented on all AI routes via `lib/rate-limit.ts`.

🟡 **Ghost JWT Token Generation Is a Stub** — `lib/publish/ghost-bridge.ts` has a `createToken()` method that returns an empty string or a stub. Publishing to Ghost will fail until the JWT generation using the Ghost Admin API key is properly implemented.

🟡 **No Retry/Backoff on AI Calls** — If Anthropic or Replicate returns a rate-limit error (HTTP 429), the API routes will immediately return a 500 to the user with credits already deducted. Implement exponential backoff or a queue for generation tasks.

🟢 **`require()` Imports in `research/route.ts`** — The research route uses CommonJS `require('fs')` and `require('path')` inside an ES module context. This is flagged by ESLint and is technically incorrect for Next.js App Router route handlers.

---

## 7. Error Handling

### What's Working
✅ All API routes are wrapped in `try/catch` blocks.
✅ HTTP status codes are used correctly (400, 401, 402, 500).
✅ The `deduct_credits` RPC returns a boolean, and the API checks both the error and the return value.

### Issues

🟡 **No Error Monitoring Service** — There is no integration with Sentry, Axiom, or similar. In production, you will have no visibility into runtime errors, failed AI calls, or payment webhook failures unless you actively check Vercel logs.
**Action:** Add Sentry (free tier is sufficient to start) with `@sentry/nextjs`.

🟡 **Credits Deducted on AI Failure** — In the generate route, `deduct_credits` is called before `generateDraft()`. If Anthropic returns an error, the user loses 14 credits with no content. Consider deducting credits only on success, or implementing a refund path on failure.

🟡 **Generic Error Messages** — `error.message || "Failed to generate draft"` is passed to the client. This can leak internal error details in some cases, and is not actionable for users in others. Define a set of user-friendly error messages for common failure modes.

---

## 8. Performance

### What's Working
✅ Turbopack enabled for development (fast HMR).
✅ TanStack Query is used for client-side data fetching (caching + deduplication).
✅ `maxDuration = 60` correctly set for long-running AI generation.

### Issues

🟠 **No `next.config.ts` Image Domain Whitelist** — Next.js `<Image>` requires external domains to be whitelisted in `next.config.ts`. Replicate image URLs, Supabase storage URLs, and Unsplash URLs are all external. Without the config, images will fail to load in production.

```typescript
// next.config.ts (minimum needed)
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'replicate.delivery' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}
```

🟡 **No Caching Strategy for AI Responses** — Research results for identical topics are not cached. Two users researching the same topic will each spend credits and make duplicate Gemini API calls. Even a short TTL cache (e.g., Redis or Supabase with a `created_at` check) would help.

🟡 **No Edge Runtime for Performance-Critical Routes** — All API routes run on Node.js runtime by default. For auth-related middleware and lightweight routes, using `export const runtime = 'edge'` would reduce cold start times significantly on Vercel.

🟢 **GSAP and Framer Motion Both Imported** — Both animation libraries are used throughout the app. This adds ~100kb+ to the bundle. Consider consolidating on one (Framer Motion is already deeply integrated with React; GSAP is better for timeline-based animation). At minimum, ensure both are tree-shaken properly.

---

## 9. Monetization Setup

### What's Working
✅ Dodo Payments is a good choice for global payments and handles India-specific compliance (UPI, GST) as a Merchant of Record.
✅ Credit top-up packs provide additional revenue streams beyond the LTD.
✅ The `deduct_credits` webhook handler correctly updates `credits_remaining` on successful payment.
✅ Email confirmation on credit purchase is implemented via Resend.
✅ Profit margins are healthy (47–89%) across all tiers.

### Issues

🔴 *(See Security: Webhook signature not verified — listed above)*

🔴 **Placeholder Product IDs** — Real Dodo product IDs must replace placeholders before any payment can be processed. The checkout flow will either fail or charge nothing.

🟠 **Agency Price Mismatch ($149 vs $199)** — The dodo config has `prod_agency_149` but the pricing page shows $199. This needs to be reconciled and the correct product created in Dodo's dashboard.

🟡 **No Refund Flow** — The Terms of Service mentions a "$1 refund if not satisfied" for the trial. There is no UI or backend route to handle refund requests. This needs to be either automated or there needs to be a process for handling it manually.

🟡 **`STRIPE_SECRET_KEY` in env_template** — If Dodo is the payment processor, Stripe's key should be removed from the env template to avoid confusion. If Stripe is kept as a backup processor, this should be documented.

🟡 **No Payment History Page** — Users have no way to view their payment history or invoices within the app. This is important for B2B customers and agency users.

---

## 10. Analytics

### What's Working
✅ Internal analytics dashboard is built (word count, cost tracking, post history).
✅ Usage data is stored in Supabase for historical querying.

### Issues

🟠 **No Product Analytics** — There is no integration with PostHog, Mixpanel, or Google Analytics. You have no visibility into: which features users actually use, where users drop off in the content wizard, which pricing tier converts best, or how many users complete their first post.
**Action:** Add PostHog (open-source, can self-host) or at minimum Google Analytics 4.

🟡 **No Admin/Business Dashboard** — There is no internal dashboard showing total users, MRR, credit consumption trends, or error rates. This is needed to operate the business. Consider a simple Supabase-powered admin page gated to your own user ID.

🟡 **"Custom Reports" is a Placeholder** — The Reports tab in the analytics dashboard shows an empty state. Either implement it or remove the tab for launch to avoid the appearance of an unfinished product.

---

## 11. Legal

### What's Working
✅ Privacy Policy exists with a February 2026 effective date and covers GDPR, CCPA, California residents, EEA/UK residents, and AI content disclosures.
✅ Terms of Service covers lifetime deals, IP, AI content ownership, acceptable use, and liability limitations.
✅ Cookie policy page exists.

### Issues

🟠 **No Cookie Consent Banner** — GDPR requires obtaining consent before setting non-essential cookies (analytics, marketing). There is a `/cookies` page but no visible consent banner or banner library integrated. This is a compliance requirement for EU customers.
**Action:** Implement a cookie consent banner (e.g., using `react-cookie-consent` or a CMP like Cookiebot).

🟡 **No GDPR Data Deletion Flow** — The Privacy Policy states users can request their data be deleted, but there is no self-serve deletion button in account settings, nor an API route to handle this. At minimum, document the manual process and add an email link; ideally, implement a "Delete My Account" button that triggers Supabase `auth.admin.deleteUser()`.

🟡 **AI Content Disclaimer** — While the Terms cover AI-generated content ownership, consider adding a visible disclaimer in the editor UI that content is AI-generated and should be reviewed before publishing. This reduces liability and sets user expectations.

🟢 **Careers Page Exists** — The `/careers` page is live. If you're not actively hiring, this could create false expectations. Consider marking roles as "Future" or removing the page until needed.

---

## 12. Hosting & Deployment

### What's Working
✅ Next.js is well-suited for Vercel deployment.
✅ Supabase handles auth, database, and storage in a managed way.
✅ The tech stack has no exotic dependencies that would complicate deployment.

### Issues

🟠 **Incomplete `env_template`** — Several environment variables used in code are missing from the template:
| Missing Variable | Used In |
|---|---|
| `REPLICATE_API_TOKEN` | `lib/ai/replicate.ts` |
| `RESEND_API_KEY` | `lib/resend.ts`, `lib/emails/` |
| `NEXT_PUBLIC_APP_URL` | Listed but not set for production |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |
| `DODO_WEBHOOK_SECRET` | Webhook signature verification |

🟠 **No CI/CD Configuration** — There is no `.github/workflows/`, `vercel.json`, or similar CI pipeline. There's no automated build verification, lint check, or test runner. Given that the build is currently broken, CI would have caught this immediately.

🟡 **Empty `next.config.ts`** — Beyond the image domain issue, this file should also configure:
- `experimental.serverActions` (if using Server Actions)
- Security headers
- Redirects for legacy URLs

🟡 **No Staging Environment Documented** — There's no evidence of a staging environment configuration. Deployments should go dev → staging → production, especially for payment webhook testing.

🟢 **`node_modules` appears in the project folder** — Ensure `node_modules` is in `.gitignore` and is not being committed to the repository.

---

## Priority Action Plan

### Before Launch (P0 — Blockers)
1. ~~🔴 Implement Dodo webhook signature verification~~ ✅ RESOLVED
2. 🔴 Add authentication to `/api/ai/image` route + credit deduction
3. 🔴 Fix TypeScript build error (`Competitor` export missing)
4. 🔴 Replace placeholder Dodo product IDs with real ones
5. 🔴 Apply the missing `usage_limits` RLS SELECT policy (if not done)

### Before Launch (P1 — High Risk)
6. ~~🟠 Add HTTP security headers to `next.config.ts`~~ ✅ RESOLVED
7. 🟠 Fix image domain whitelist in `next.config.ts`
8. ~~🟠 Fix Agency price mismatch ($149 vs $199) in Dodo config~~ ✅ RESOLVED
9. 🟠 Fix connections table `platform` check constraint to include all bridges
10. 🟠 Remove `fs.appendFileSync` debug logging from research route
11. ~~🟠 Consolidate schema files into proper Supabase migrations~~ ✅ RESOLVED
12. 🟠 Fix all lint errors (unescaped entities + `any` types)

### Post-Launch (P2 — Important)
13. 🟡 Add cookie consent banner (GDPR compliance)
14. 🟡 Add product analytics (PostHog or GA4)
15. 🟡 Implement GDPR data deletion flow in account settings
16. 🟡 Add error monitoring (Sentry)
17. 🟡 Add payment history page
18. 🟡 Implement Ghost JWT token generation (currently a stub)
19. 🟡 Add credit refund on AI generation failure
20. 🟡 Add a CI/CD pipeline (GitHub Actions)

---

*Audit generated: February 27, 2026*
*Resolution notes added: March 4, 2026*
*Updated with dark mode redesign + Imagen 4 notes: March 7, 2026*
