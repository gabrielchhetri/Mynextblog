# MyNextBlog — Full Redesign Plan

## Scope

Redesign **all pages** across the entire application: public marketing pages, authentication flows, the full dashboard (including all sub-pages), the editor, the wizard, and shared UI primitives.

---

## Current State Inventory

### Pages to Redesign (36 total)

#### Public / Marketing (19 pages)

| # | Page | Route | Key Components |
|---|------|-------|----------------|
| 1 | Landing (v1) | `/` | Navbar, Hero, SocialProof, Problem, Features, Process, Multilingual, ComparisonTable, Testimonials, Pricing, FAQ, CTA, Footer, StickyCTA |
| 2 | Landing (v2) | `/landing-v2` | HeroV2, HeadlineGenerator, AIModelsShowcase + shared sections |
| 3 | About | `/about` | Values cards, Founders section, CTA |
| 4 | Features | `/features` | Feature cards grid (Sonnet, Palette, Globe, etc.) |
| 5 | How It Works | `/how-it-works` | Step cards, Process diagram |
| 6 | Pricing | `/pricing` | PricingCard tiers |
| 7 | FAQ | `/faq` | Accordion FAQs |
| 8 | Contact | `/contact` | ContactForm, social links, FAQ accordion |
| 9 | Blog Index | `/blog` | BlogHero, BlogCategories, BlogCard grid |
| 10 | Blog Post | `/blog/[slug]` | BlogPostContent, TOC, AuthorCard, RelatedPosts, ReadingProgress |
| 11 | Alternatives (index + dynamic) | `/alternatives/[slug]` | AlternativeHero, Comparison, Reasons, CTA |
| 12 | Compare (dynamic) | `/compare/[slug]` | ComparisonHero, Table, FAQ, Verdict, CTA |
| 13 | Changelog | `/changelog` | Release timeline |
| 14 | Careers | `/careers` | Job listings |
| 15 | Docs | `/docs` | Documentation hub |
| 16 | Privacy | `/privacy` | Policy text |
| 17 | Terms | `/terms` | Policy text |
| 18 | Cookies | `/cookies` | Policy text |
| 19 | Tools — Headline Generator | `/tools/headline-generator` | Interactive headline tool |

#### Auth (4 pages)

| # | Page | Route |
|---|------|-------|
| 20 | Login | `/login` |
| 21 | Signup | `/signup` |
| 22 | Trial | `/trial` |
| 23 | Auth Callback / Error | `/auth/callback`, `/auth/auth-code-error` |

#### Payment (2 pages)

| # | Page | Route |
|---|------|-------|
| 24 | Payment Success | `/payment/success` |
| 25 | Payment Failure | `/payment/failure` |

#### Dashboard (10 pages)

| # | Page | Route | Key Components |
|---|------|-------|----------------|
| 26 | Dashboard Home | `/dashboard` | StatsOverview, RecentDrafts, QuickActions, ConnectWidget, WorkspacesWidget, GenerationModal, OnboardingModal |
| 27 | Content Library | `/dashboard/content` | ContentStats, ContentGrid/Table, ContentFilters, SavedViewsTabs, BulkActionBar, ContentPreviewPanel |
| 28 | Calendar | `/dashboard/calendar` | CalendarView, KanbanView, ListView, EventCard, PostDetailModal |
| 29 | Analytics | `/dashboard/analytics` | AnalyticsDashboard, TrendingUp metrics |
| 30 | Connections | `/dashboard/connections` | ConnectionCard, ConnectionDetailsPanel |
| 31 | Settings | `/dashboard/settings` | SubscriptionPlans, Preferences, ApiKeys, DangerZone, CreditPurchaseHistory |
| 32 | Research | `/dashboard/research` | ResearchAgent, ResearchResults |
| 33 | QA | `/dashboard/qa` | QADashboard |
| 34 | Team | `/dashboard/team` | Team members, invites, seat management |
| 35 | New Post (Wizard) | `/dashboard/new` | 5-step wizard (Topic → Research → Preview → Template → Publish) |

#### Editor (1 page)

| # | Page | Route | Key Components |
|---|------|-------|----------------|
| 36 | Rich Editor | `/editor/[id]` | Tiptap editor, Toolbar, BubbleMenu, FloatingMenu, PublishDialog, SEO sidebar, Template sidebar, BlogQualityScore |

---

## Design System Foundation

### Current Tokens (to evolve, not discard)

- **Fonts**: Syne (display), DM Sans (body), DM Mono (mono)
- **Base palette**: Dark-first — `--bg: #08090D`, surfaces `#0F1219` → `#1C2030`
- **Accents**: Red (#EF4444), Gold (#F59E0B), Teal (#14B8A6), Green (#22C55E), Blue (#3B82F6)
- **Glass effects**: `.glass`, `.glass-card`, `.glass-hover` with backdrop-blur
- **Shadows**: 2-tier system (`--shadow`, `--shadow-lg`)
- **Radius**: `6px` standard, `10px` large
- **UI framework**: shadcn/ui (new-york style) + Tailwind CSS v4 + Radix UI

### Primitives to Update (29 components in `components/ui/`)

Accordion, AlertDialog, Avatar, Badge, Button, Calendar, Card, Checkbox, Dialog, DropdownMenu, HoverCard, Input, Label, Popover, Progress, RadioGroup, ScrollArea, Select, Separator, Sheet, Skeleton, Slider, Sonner, Switch, Table, Tabs, Textarea, Toggle, Tooltip

---

## Redesign Phases

### Phase 0 — Design Tokens & Primitives

**Goal**: Refresh the core visual language before touching any pages.

- [ ] **0.1 — Color palette refresh**: Refine `globals.css` tokens — evaluate accent colors, surface hierarchy, and contrast ratios. Consider a more cohesive palette (e.g., unify around 2-3 accent colors instead of 5).
- [ ] **0.2 — Typography scale**: Review and tighten the type scale — define explicit size/weight/line-height tokens for headings (h1–h6), body, captions, labels.
- [ ] **0.3 — Spacing & layout tokens**: Standardize section padding, container max-widths, gap values into reusable utility classes or CSS variables.
- [ ] **0.4 — Motion tokens**: Define animation durations, easings, and transition presets for consistency across all pages.
- [ ] **0.5 — Updated UI primitives**: Restyle Button, Card, Input, Badge, Dialog, Tabs, and other frequently used `components/ui/` components to match the new visual direction.
- [ ] **0.6 — New shared components**: Identify and build any missing pieces (e.g., stat cards, section wrappers, page headers, empty states) as reusable building blocks.

### Phase 1 — Public Marketing Pages

**Goal**: Unified, conversion-optimized marketing presence.

- [ ] **1.1 — Navbar** (`components/landing/navbar.tsx`): Redesign top navigation — cleaner layout, improved mobile menu, sticky behavior, clear CTA hierarchy.
- [ ] **1.2 — Footer** (`components/landing/footer.tsx`): Redesign footer — organized link groups, newsletter signup, brand presence.
- [ ] **1.3 — Hero** (`components/landing/hero.tsx`, `hero-v2.tsx`): Consolidate into one definitive hero — compelling headline, subtext, primary CTA, social proof, interactive visual or product screenshot.
- [ ] **1.4 — Landing sections**: Redesign SocialProof, Problem, Features, Process, Multilingual, ComparisonTable, Testimonials, Pricing, FAQ, CTA, StickyCTA, AIModelsShowcase.
- [ ] **1.5 — Landing page composition** (`app/page.tsx`): Re-assemble landing from updated sections, ensure visual rhythm and scroll flow.
- [ ] **1.6 — About** (`app/about/page.tsx`): Redesign values, team/founders, mission statement.
- [ ] **1.7 — Features** (`app/features/page.tsx`): Redesign feature showcase — better visual hierarchy, icons, interactive elements.
- [ ] **1.8 — How It Works** (`app/how-it-works/page.tsx`): Redesign process flow — timeline/stepper, clear steps, visual connection between stages.
- [ ] **1.9 — Pricing** (`app/pricing/page.tsx`, `components/pricing/pricing-card.tsx`): Redesign pricing tiers — highlight recommended plan, toggle annual/monthly, feature comparison.
- [ ] **1.10 — FAQ** (`app/faq/page.tsx`): Refresh accordion UI, add search, category grouping.
- [ ] **1.11 — Contact** (`app/contact/page.tsx`): Redesign contact form, improve layout.
- [ ] **1.12 — Legal pages** (Privacy, Terms, Cookies): Consistent article layout with TOC.
- [ ] **1.13 — Changelog** (`app/changelog/page.tsx`): Timeline-based release log.
- [ ] **1.14 — Careers** (`app/careers/page.tsx`): Job listing layout, company culture section.
- [ ] **1.15 — Docs** (`app/docs/page.tsx`): Documentation layout with sidebar nav, search, code blocks.

### Phase 2 — Blog

**Goal**: Professional blog reading experience.

- [ ] **2.1 — Blog Index** (`app/blog/page.tsx`): Redesign blog listing — featured post, category filters, card grid, pagination.
- [ ] **2.2 — Blog Post** (`app/blog/[slug]/page.tsx`): Redesign article layout — improved typography, TOC, reading progress, author card, related posts, share buttons.
- [ ] **2.3 — Blog components**: Refresh BlogCard, BlogHero, BlogCategories, BlogTOC, BlogAuthorCard, BlogRelatedPosts, BlogShare, ReadingProgress.

### Phase 3 — Comparison & Alternatives

**Goal**: High-converting competitor comparison pages.

- [ ] **3.1 — Alternatives** (`app/alternatives/[slug]`): Redesign hero, comparison table, reasons section, CTA.
- [ ] **3.2 — Compare** (`app/compare/[slug]`): Redesign side-by-side comparison — clearer victory indicators, feature matrix, verdict.

### Phase 4 — Auth & Onboarding

**Goal**: Frictionless authentication and first-run experience.

- [ ] **4.1 — Login** (`app/login/page.tsx`): Redesign — clean form, social login buttons, brand presence.
- [ ] **4.2 — Signup** (`app/signup/page.tsx`): Redesign — multi-step or streamlined, value propositions sidebar.
- [ ] **4.3 — Trial** (`app/trial/page.tsx`): Redesign trial flow — clear value prop, urgency, simple activation.
- [ ] **4.4 — Payment pages**: Redesign success (confetti + next steps) and failure (clear error + retry).
- [ ] **4.5 — Onboarding modal** (`components/dashboard/onboarding-modal.tsx`): Redesign first-run checklist/wizard.

### Phase 5 — Dashboard Shell & Home

**Goal**: Clean, information-dense dashboard that surfaces the right data.

- [ ] **5.1 — App Shell** (`components/dashboard/app-shell.tsx`): Redesign sidebar (navigation, credit meter, workspace switcher) + topbar (search, notifications, user menu).
- [ ] **5.2 — Dashboard Home** (`app/dashboard/page.tsx`): Redesign — greeting, AI insights banner, stats overview, recent drafts, quick actions, onboarding checklist.
- [ ] **5.3 — Credit Meter** (`sidebar-credit-meter.tsx`, `credit-meter.tsx`): Redesign credit display — progress bar, usage trend, low-credit warning.
- [ ] **5.4 — Quick Actions** (`quick-actions.tsx`): Redesign action buttons — clear hierarchy, keyboard shortcuts hints.
- [ ] **5.5 — Generation Modal** (`generation-modal.tsx`): Redesign content creation trigger.

### Phase 6 — Dashboard Feature Pages

**Goal**: Polished, functional feature pages inside the dashboard.

- [ ] **6.1 — Content Library** (`app/dashboard/content/page.tsx`): Redesign grid/table views, filters, bulk actions, preview panel, empty state.
- [ ] **6.2 — Calendar** (`app/dashboard/calendar/page.tsx`): Redesign calendar, kanban, and list views — event cards, post detail modal.
- [ ] **6.3 — Analytics** (`app/dashboard/analytics/page.tsx`): Redesign charts, metrics cards, performance trends.
- [ ] **6.4 — Connections** (`app/dashboard/connections/page.tsx`): Redesign platform cards, connection details panel, test status.
- [ ] **6.5 — Settings** (`app/dashboard/settings/page.tsx`): Redesign preferences, API keys, subscription plans, credit history, danger zone.
- [ ] **6.6 — Research** (`app/dashboard/research/page.tsx`): Redesign research agent UI, results display.
- [ ] **6.7 — QA** (`app/dashboard/qa/page.tsx`): Redesign quality assurance dashboard.
- [ ] **6.8 — Team** (`app/dashboard/team/page.tsx`): Redesign team management — member cards, invites, roles.

### Phase 7 — Wizard

**Goal**: Smooth, confidence-building multi-step content creation flow.

- [ ] **7.1 — Wizard Shell** (`wizard-shell.tsx`, `wizard-modal-shell.tsx`): Redesign wrapper, stepper, progress indicator.
- [ ] **7.2 — Step 1: Topic** (`step-1-topic.tsx`): Redesign topic input, AI suggestions, content type selector.
- [ ] **7.3 — Step 2: Research** (`step-2-research.tsx`): Redesign research preview, customization options.
- [ ] **7.4 — Step 3: Preview** (`step-3-preview.tsx`): Redesign draft preview, editing options.
- [ ] **7.5 — Step 4: Templates** (`step-4-templates.tsx`): Redesign template gallery, preview modal, customization (accent, font).
- [ ] **7.6 — Step 5: Publish** (`step-5-publish.tsx`): Redesign publishing options, platform selection, scheduling.
- [ ] **7.7 — Credit Estimator** (`credit-estimator.tsx`): Redesign cost breakdown display.

### Phase 8 — Editor

**Goal**: Distraction-free, powerful writing experience.

- [ ] **8.1 — Editor Layout** (`editor-layout.tsx`, `editor-shell.tsx`): Redesign editor frame — clean chrome, focus mode toggle, responsive.
- [ ] **8.2 — Toolbar** (`toolbar.tsx`): Redesign formatting toolbar — grouped controls, clean icons, keyboard shortcut hints.
- [ ] **8.3 — Editor Core** (`editor.tsx`): Typography refinement, block styling, placeholder text.
- [ ] **8.4 — Bubble & Floating Menus** (`bubble-menu.tsx`, `floating-menu.tsx`): Redesign contextual menus.
- [ ] **8.5 — SEO Sidebar** (`seo-sidebar.tsx`): Redesign SEO panel — scores, suggestions, meta preview.
- [ ] **8.6 — Template Sidebar** (`template-sidebar.tsx`): Redesign template preview/switch panel.
- [ ] **8.7 — Blog Quality Score** (`blog-quality-score.tsx`): Redesign quality metrics display.
- [ ] **8.8 — Publish Dialog** (`publish-dialog.tsx`): Redesign publishing confirmation — platform selection, preview, schedule.
- [ ] **8.9 — AI Block Extension** (`extensions/ai-block.ts`, `ai-block-view.tsx`): Redesign AI-generated content blocks inline.
- [ ] **8.10 — Slash Command** (`extensions/slash-command.tsx`): Redesign command palette UI.

### Phase 9 — Tools & Utilities

- [ ] **9.1 — Headline Generator** (`app/tools/headline-generator/page.tsx`): Redesign interactive tool page.
- [ ] **9.2 — Unsubscribe** (`app/unsubscribe/page.tsx`): Clean unsubscribe confirmation.

### Phase 10 — Polish & QA

- [ ] **10.1 — Responsive audit**: Test all pages on mobile, tablet, desktop breakpoints.
- [ ] **10.2 — Dark mode consistency**: Ensure all tokens and components render correctly.
- [ ] **10.3 — Animation & transition pass**: Verify motion tokens are applied consistently, no jank.
- [ ] **10.4 — Accessibility audit**: Run axe/Lighthouse checks — focus states, color contrast, screen reader labels, keyboard navigation.
- [ ] **10.5 — Performance check**: Ensure no regressions — bundle size, LCP, CLS, FID.
- [ ] **10.6 — Cross-browser testing**: Chrome, Firefox, Safari, Edge.

---

## Component Counts by Phase

| Phase | Components to Touch | Estimated Files |
|-------|-------------------|-----------------|
| 0 — Tokens & Primitives | globals.css + 29 UI primitives + new shared | ~35 |
| 1 — Marketing | 21 landing + 5 page files | ~26 |
| 2 — Blog | 9 blog components + 2 pages | ~11 |
| 3 — Comparison/Alternatives | 9 components + 2 pages | ~11 |
| 4 — Auth & Onboarding | 5 pages + onboarding modal | ~6 |
| 5 — Dashboard Shell & Home | 6 components + 1 page | ~7 |
| 6 — Dashboard Features | 20+ components + 8 pages | ~28 |
| 7 — Wizard | 10 components | ~10 |
| 8 — Editor | 11 components + extensions | ~15 |
| 9 — Tools | 2 pages | ~2 |
| 10 — Polish | Audit pass across all | ~0 new |
| **Total** | | **~151 files** |

---

## Constraints & Principles

1. **No breaking changes to data flow** — Redesign is visual/UX only. Do not alter Zustand stores, React Query hooks, Context providers, API routes, or database schemas.
2. **Incremental delivery** — Each phase should result in a working, deployable state. No half-finished pages.
3. **Mobile-first** — Design for mobile, enhance for desktop.
4. **Accessibility** — WCAG 2.1 AA minimum. Proper focus management, contrast ratios, ARIA labels.
5. **Performance** — No heavy animation libraries. Use CSS transitions + Framer Motion (already present). Lazy-load below-fold sections.
6. **Consistency** — Every page should feel like the same product. Shared section wrappers, heading styles, spacing.
7. **Dark mode only** — The app is dark-mode-first. No light mode variant needed (for now).

---

## Open Questions (Decide Before Starting)

1. **Keep or change fonts?** Current: Syne (display) + DM Sans (body) + DM Mono. These are solid — consider keeping.
2. ~~**Primary accent color?**~~ **RESOLVED** — Theme B "Aurora" applied: Violet (`#8B5CF6`) primary + Teal (`#14B8A6`) accent. See `globals.css`.
3. **Consolidate landing pages?** v1 and v2 exist — pick one direction and archive the other.
4. **New illustrations/images needed?** Hero visuals, feature illustrations, dashboard screenshots for marketing pages. Use Imagen 4.0 script to generate.
5. **Reference design inspiration?** Any specific SaaS products to draw from (Linear, Vercel, Notion, Raycast, etc.)?
6. **Animation level?** Subtle (micro-interactions only) vs. expressive (scroll-triggered animations, page transitions)?

---

## Execution Order Recommendation

```
Phase 0 (Tokens) → Phase 5 (Dashboard Shell) → Phase 6 (Dashboard Pages) →
Phase 7 (Wizard) → Phase 8 (Editor) → Phase 4 (Auth) →
Phase 1 (Marketing) → Phase 2 (Blog) → Phase 3 (Comparison) →
Phase 9 (Tools) → Phase 10 (Polish)
```

**Rationale**: Start with tokens so every subsequent phase inherits the new look. Dashboard shell next because it wraps all internal pages. Then feature pages, wizard, editor. Marketing pages last because they change most frequently and benefit from screenshots of the finished product.
