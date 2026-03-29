# MyNextBlog — Full UI/UX Design Audit

**Date**: March 25, 2026
**Scope**: End-to-end review of landing pages, dashboard, wizard, editor, and design system
**Method**: Source code analysis of all components, styles, and layouts

---

## Executive Summary

MyNextBlog has a **strong design foundation** — a mature token system, consistent spacing, thoughtful animations, and solid dark mode support. The design system scores high on technical quality (9/10). However, the overall *experience* has gaps that likely explain the "something feels off" instinct. The issues aren't about bad design — they're about **missing polish layers** that separate a good product from one that feels premium.

**Overall scores:**

| Area | Score | Verdict |
|---|---|---|
| Design System & Tokens | 9/10 | Excellent — comprehensive, well-organized |
| Landing / Marketing Pages | 8.5/10 | Strong visuals, minor consistency gaps |
| Dashboard & Workspace | 8/10 | Clean layout, missing some UX conveniences |
| Wizard / Creation Flow | 8/10 | Good structure, some friction points |
| Editor Experience | 7.5/10 | Functional but dense, could feel more premium |
| Accessibility | 7/10 | Good foundation, needs contrast and focus audit |

---

## What's Working Well

These are genuine strengths worth preserving:

**Design system maturity.** The Aurora v2 token system is excellent — 4-level ink hierarchy, 4-level surface hierarchy, 7 accent colors, semantic mappings, colored shadows, and animation tokens. Nearly zero hardcoded values in components. This is better than most production SaaS apps.

**Typography stack.** The four-font system (Syne display, DM Sans body, DM Mono code, Outfit logo) is distinctive and well-implemented with proper weight hierarchies and tight headline leading (1.08–1.15).

**Dark mode.** Complete color palette inversion with careful opacity management and a clever white-transparency fix for light mode. Not an afterthought.

**Animation philosophy.** Framer Motion with spring physics, `prefers-reduced-motion` respected throughout, staggered entrance animations, and the aurora mesh background creates a premium feel.

**Responsive approach.** Mobile-first with consistent breakpoints, drawer-based sidebar on mobile, proper touch targets, and no awkward tablet-breakpoint gaps.

---

## Critical Issues (Fix These First)

### 1. No Global Search / Command Palette

**Impact: High | Effort: Medium**

The dashboard has no `Cmd+K` / `Ctrl+K` search anywhere. For a content platform where users accumulate dozens or hundreds of posts, this is a significant usability gap. Users have no fast way to find a specific draft, navigate to a tool, or trigger an action without clicking through menus.

**Recommendation:** Add a command palette (shadcn/ui has one via `cmdk`) that searches drafts by title, navigates to any page, and exposes quick actions (new post, check credits, etc.).

### 2. No Unsaved Work Protection in Wizard

**Impact: High | Effort: Low**

The wizard has persistent Zustand state (survives refresh), but there's no `beforeunload` confirmation or route-change guard. A user mid-generation who accidentally navigates away loses their context without warning.

**Recommendation:** Add a `beforeunload` listener and a Next.js route-change interceptor when wizard state is dirty.

### 3. Destructive Actions Use `browser.confirm()`

**Impact: Medium | Effort: Low**

Workspace deletion and draft deletion use the native browser `confirm()` dialog, which breaks the visual language of the app and provides no undo capability.

**Recommendation:** Replace with shadcn AlertDialog components that match the app's design. Consider adding undo (soft delete with 10s grace period) instead of hard confirmation.

### 4. Color Contrast Concerns

**Impact: Medium | Effort: Medium**

Several uses of `text-ink-muted` (#7A7A8A) on light backgrounds may not meet WCAG AA 4.5:1 contrast ratio for normal text. The `text-ink-faint` (#A0A0B0) token is almost certainly below threshold for body text.

**Recommendation:** Audit all ink-muted and ink-faint usage with a contrast checker. Darken `--ink-muted` to at least #6A6A7A or restrict faint tokens to large text / decorative use only.

---

## Landing & Marketing Pages

### Strengths
- Consistent section spacing (`py-20 md:py-28`) creates good rhythm
- Hero with mouse-tracking glow, rotating text animation, and aurora mesh background feels premium
- Bento feature grid is well-abstracted and reusable
- CTA strategy is solid: hero dual-button + mid-page section + sticky bottom CTA + nav CTA
- Shimmer effect on primary buttons adds polish
- Testimonials with masonry-like offset layout and avatar gradients

### Issues to Address

**Hardcoded colors in some components.** A few landing components use raw hex values (`from-[#F4F0FF]`, `to-[#16142A]`) instead of CSS variables, creating maintenance risk and inconsistency. The hero background is hardcoded differently from other alternating sections.

**Animation budget not managed.** Multiple simultaneous animations (aurora drift at 20s, mouse-follow glow, button shimmer at 3s, dot shimmer) could impact performance on lower-end devices. The button shimmer runs indefinitely — consider triggering it only on hover.

**Comparison table on mobile.** The pricing comparison uses `overflow-x-auto` with `min-w-[700px]`, forcing horizontal scroll on mobile. Consider a stacked card layout or feature-by-feature accordion for small screens.

**Mobile CTA touch targets.** Some CTAs use `h-9` (36px), which is below the recommended 44px minimum for mobile touch targets. Bump to `h-10` or `h-11` on mobile.

---

## Dashboard & Workspace

### Strengths
- Collapsible sidebar (260px → 68px) with spring animation is smooth
- Navigation grouped logically (Main, Tools, Account) with active state indicators
- Stats cards with animated number springs and color-coded icons
- Workspace switcher with gradient avatars and emoji identifiers
- Good empty states with icon + CTA + supportive messaging
- Dual view modes (table/grid) with robust filtering in content library

### Issues to Address

**Badge dots too subtle when sidebar collapsed.** The small indicator dots on collapsed sidebar icons are easy to miss. Consider using numeric mini-badges or a more prominent visual treatment.

**No breadcrumb navigation.** Deeper dashboard pages (content → edit → specific draft) have no breadcrumb trail. Users lose context about where they are in the hierarchy.

**Loading skeleton could be richer.** Current skeletons use basic `animate-pulse` gray rectangles. A shimmer effect (left-to-right gradient sweep) would feel more polished and communicate loading more clearly.

**Missing "last activity" context.** The dashboard shows post counts and status but doesn't surface when things last happened — when was this draft last edited? When was a post last published? Temporal context helps users prioritize.

**No bulk action confirmation.** The content library has bulk selection but limited confirmation before batch operations. Batch status changes or deletions should show a summary before executing.

---

## Wizard / Content Creation Flow

### Strengths
- Clear 5-step linear progression with animated stepper and connecting progress line
- Step 2 (Research) has excellent multi-stage progress visualization with provider indicators
- Smart topic suggestions with 500ms debounce after 5+ characters
- Template recommendation system with AI-powered matching
- Customization sheet for accent color and font pairing
- Credit cost shown upfront with pipeline visualization
- Social preview cards (Google, Twitter, LinkedIn) in publish step

### Issues to Address

**No estimated time shown.** The AI generation process takes significant time but the wizard never tells users how long to expect. Even a rough "~2 minutes" estimate at the start would reduce anxiety.

**Step 2 content preview is passive.** During generation, users watch a progress bar and log entries. There's no way to cancel a generation that's going wrong, and no partial preview appears until late in the process. Consider streaming content as it generates.

**Step 3 "Alternatives" is PRO-locked without explanation.** The "Alternatives" button shows a PRO badge but doesn't explain what alternatives means or why it's valuable — missing an upsell opportunity.

**Template grid is overwhelming.** 24 templates in a grid with minimal visual differentiation can cause decision paralysis. Consider showing 3–4 recommended templates prominently first, with an "See all 24" expansion, rather than displaying everything at once.

**No way to go back and tweak.** Once content is generated, there's no option to adjust parameters (tone, length, keywords) and regenerate without starting over. A "Refine" option that preserves research but re-runs the writing stage would save credits and time.

**Form validation is front-loaded only.** The wizard relies on disabled buttons for validation. There are no inline field-level error messages — if something's wrong, the user has to figure out what's missing.

---

## Editor Experience

### Strengths
- Comprehensive Tiptap v2 setup with 10+ extensions
- Slash command menu for quick block insertion
- Inline floating toolbar appears on text selection
- Auto-save with 3-second debounce
- Device preview toggles (desktop/tablet/mobile)
- Real-time character count, word count, reading time in footer
- SEO sidebar with Flesch-Kincaid readability score

### Issues to Address

**Toolbar is dense.** The formatting toolbar has 40+ buttons in a single row. This is visually overwhelming, especially for non-power-users. Consider grouping into collapsible sections or a contextual toolbar that shows relevant options based on the current block type.

**No AI assistance in editor.** The generation happens entirely in the wizard. Once in the editor, users lose access to AI — they can't ask to rewrite a paragraph, expand a section, or change tone. An inline AI command (select text → "Rewrite with AI") would significantly improve the editing experience.

**Image upload UX is split.** The image popover has two tabs (Upload and URL) which is fine, but the upload experience could show image compression/optimization status, and there's no inline drag-and-drop onto the editor canvas itself.

**No version history.** With auto-save, users can't see or revert to previous versions of their content. A simple "last 5 auto-saves" timeline would prevent accidental data loss.

**Section regeneration flow unclear.** The credit system charges 2 credits for section regeneration, but the UI for triggering this isn't prominent in the editor. Users may not know they can regenerate individual sections.

---

## Design System & Consistency

### Strengths
- Comprehensive CSS custom properties covering colors, surfaces, typography, shadows, transitions
- 4-font system with semantic assignment (display, body, mono, logo)
- Consistent border radius hierarchy: `lg` (8px), `xl` (12px), `full` (pill)
- 3-tier shadow system with colored accent shadows
- Advanced utilities: glassmorphism, glow effects, gradients, dot grids, noise textures
- All shadcn/ui components use semantic tokens, not hardcoded values
- Button system with 7 variants, 4 sizes, consistent active scale effect
- Badge component with 6 semantic variants (default, success, warning, info, destructive, outline)

### Minor Inconsistencies Found

**Mixed color approaches in landing pages.** Some components use `var(--surface)` (CSS vars) while others use Tailwind class names like `bg-[#F4F0FF]`. The landing components should standardize on one approach.

**Gap sizing not systematic.** Gaps across the app range from `gap-1.5` to `gap-8` without a clear pattern. Consider defining standard gap tokens (tight: 2, normal: 4, loose: 6, spacious: 8).

**Dialog overlay hardcoded.** The overlay uses `bg-black/70` directly rather than a semantic token. Minor, but worth extracting for consistency.

**Shadow-md used in buttons but not in token system.** The button component uses Tailwind's built-in `shadow-md` while the design system defines `--shadow-xs`, `--shadow`, and `--shadow-lg`. These should align.

---

## Accessibility Audit Summary

### What's Good
- `prefers-reduced-motion` respected throughout with `useReducedMotion()` hook
- ARIA labels on sidebar toggle, icon buttons, checkboxes, menu triggers
- Semantic HTML (`<main>`, `<header>`, `<nav>`) used correctly
- Focus-visible styles defined globally with violet outline
- Keyboard handlers on interactive div elements

### What Needs Work

**Contrast ratios.** `--ink-muted` and `--ink-faint` need verification against WCAG AA. Several secondary text elements may fall below 4.5:1.

**Focus trapping in modals.** No `focus-trap` library visible in dialog implementations. Users tabbing through a modal can escape behind the overlay.

**Color-only status indicators.** Some status badges rely on color alone (teal for published, amber for draft) without text labels or icons for color-blind users. The dots in the collapsed sidebar are especially problematic.

**Missing skip navigation.** No "skip to main content" link for screen reader users navigating past the sidebar.

**Touch target sizes.** Some icon-only buttons use `h-8 w-8` (32px), below the 44px WCAG recommendation for touch targets.

---

## Top 10 Recommendations (Prioritized)

| # | Recommendation | Impact | Effort |
|---|---|---|---|
| 1 | Add command palette (Cmd+K) for global search and navigation | High | Medium |
| 2 | Add unsaved work protection in wizard and editor | High | Low |
| 3 | Replace `confirm()` with AlertDialog for destructive actions | Medium | Low |
| 4 | Run full WCAG contrast audit and fix ink-muted/faint tokens | Medium | Medium |
| 5 | Add estimated generation time and cancel option in wizard Step 2 | Medium | Medium |
| 6 | Reduce template grid overwhelm — show recommendations first | Medium | Low |
| 7 | Add inline AI rewrite capability in the editor | High | High |
| 8 | Simplify editor toolbar — group or contextualize formatting options | Medium | Medium |
| 9 | Add focus trap to all modal dialogs | Medium | Low |
| 10 | Add version history / undo for auto-saved content | Medium | High |

---

## Conclusion

The "lacking" feeling likely comes from a combination of missing **power-user conveniences** (command palette, version history, inline AI), **trust signals** (time estimates, cancellation, undo), and **polish details** (contrast, focus management, richer skeletons). The design system and visual foundation are genuinely strong — what's needed is a UX layer on top that makes the app feel more responsive to user intent and more forgiving of mistakes.

The good news: most of the high-impact items are low-to-medium effort. Adding a command palette, unsaved-work guards, and replacing native confirms with proper dialogs would make the biggest difference for the least work.
