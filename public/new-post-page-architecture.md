# New Post Page Architecture

## Overview

The New Post page is a 5-step wizard for AI-powered content creation. It guides users from topic ideation through research, preview, design, and publishing.

---

## Current State

**5-Step Wizard:**
1. **Topic** - Enter topic, smart suggestions, config (tone, length, audience)
2. **Research** - AI research with sources
3. **Preview** - Generated content preview
4. **Design** - Template selection
5. **Publish** - Platform selection, scheduling

**Strengths:**
- Clean step-by-step flow
- Animated transitions (Framer Motion)
- Smart suggestions on topic input
- Advanced options panel
- Zustand state management

**Components (8 files, ~89KB total):**
- wizard-shell.tsx (shell, stepper)
- wizard-stepper.tsx (progress indicator)
- step-1-topic.tsx (topic input, config)
- step-2-research.tsx (AI research)
- step-3-preview.tsx (content preview)
- step-4-templates.tsx (template selection)
- step-5-publish.tsx (publish options)
- template-preview-modal.tsx (template modal)

---

## Industry Best Practices (2026)

| Practice | Description |
|----------|-------------|
| **Progressive Disclosure** | Show basic options first, advanced on demand |
| **Quick Start Templates** | Pre-built templates for common content types |
| **AI Transparency** | Show AI confidence, sources, edits |
| **Draft Auto-save** | Save progress automatically |
| **Keyboard Shortcuts** | Power user efficiency |
| **Credit Estimation** | Show credit cost before generation |
| **Content Type Selection** | Blog, social, newsletter, etc. |

---

## Proposed Enhancements

### 1. Quick Start Panel (Step 1)

Add content type selector at the start:
- Blog Post (default)
- Social Media Thread
- Newsletter
- Product Description
- Landing Page Copy

With preset configurations per type.

### 2. Credit Estimation Widget

Show estimated credits before generation:
- Based on content length
- Research depth
- Image generation

### 3. AI Confidence Indicator (Step 3)

Show AI confidence scores:
- SEO Score: 85%
- Readability: A
- Originality: 92%
- Fact-check suggestions

### 4. Quick Actions Toolbar (Step 3)

Floating toolbar in preview:
- Regenerate section
- Expand paragraph
- Simplify text
- Add statistics
- Insert call-to-action

### 5. Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+Enter | Next step |
| Ctrl+G | Generate |
| Ctrl+S | Save draft |
| Escape | Cancel |

### 6. Progress Auto-save

- Save wizard state to localStorage
- Resume interrupted sessions
- "Continue where you left off" prompt

---

## Proposed Changes

### [MODIFY] [step-1-topic.tsx](file:///c:/Users/Gabriel/Desktop/Web%20Apps/Autoblogger%20V1/components/wizard/step-1-topic.tsx)
- Add content type selector
- Add credit estimation preview

### [NEW] content-type-selector.tsx
- Visual selector for content types
- Preset configurations

### [NEW] credit-estimator.tsx
- Real-time credit calculation
- Usage preview

### [NEW] ai-confidence-panel.tsx
- SEO, readability, originality scores
- Fact-check suggestions

### [NEW] quick-actions-toolbar.tsx
- Floating toolbar for content editing
- AI-powered quick actions

---

## Verification
- Content type selector works
- Credit estimation displays
- Keyboard shortcuts function
- Auto-save preserves state
