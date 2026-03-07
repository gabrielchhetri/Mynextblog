# AI Models Guide - MyNextBlog

## Overview

MyNextBlog uses a **primary + fallback** model architecture. Anthropic models (Claude) are always tried first. Google Gemini is activated automatically only if the primary call fails (network error, timeout, overload) or Anthropic credits are exhausted. This keeps costs low and quality high under normal conditions, while ensuring the platform stays up during provider outages.

The actual model routing is enforced in `lib/ai/anthropic.ts` (primary) and `lib/ai/gemini.ts` (fallback).

---

## Primary Models (Anthropic — Always Used First)

### Claude Sonnet 4.6 — Content Writing ("Lumina")
- **Provider:** Anthropic
- **Purpose:** Long-form blog post generation
- **Model ID:** `claude-sonnet-4-6`
- **Tokens:** Up to 4,000 output tokens per post
- **Features:**
  - Best-in-class long-form writing quality
  - 200K token context window
  - SEO-aware structure (H2/H3 headings, keyword weaving)
  - Multilingual output across all 6 supported languages
- **Used by:** `lib/ai/anthropic.ts` → `generateDraft()`
- **Route:** `POST /api/ai/generate`

### Claude Haiku 4.5 — Research, SEO & Image Prompts ("Synapse")
- **Provider:** Anthropic
- **Purpose:** Topic research, SEO metadata generation, image prompt creation, image analysis
- **Model ID:** `claude-haiku-4-5-20251001`
- **Features:**
  - Fastest Claude model — ideal for high-frequency sub-tasks
  - 200K token context window
  - Lowest cost-per-token in the Claude family
  - Returns structured JSON reliably
- **Used by:**
  - `lib/ai/anthropic.ts` → `researchTopic()` (research)
  - `lib/ai/anthropic.ts` → `generateSEO()` (meta titles, descriptions, slugs, tags)
  - `lib/ai/config.ts` tasks: `imagePrompt`, `imageAnalysis`
- **Routes:** `POST /api/ai/research`, `POST /api/ai/optimize`

---

## Fallback Model (Google Gemini — Used Only When Primary Fails)

### Gemini 2.5 Flash — Universal Fallback
- **Provider:** Google
- **Purpose:** Fallback for research, content writing, and SEO when Anthropic is unavailable
- **Model ID:** `gemini-2.5-flash`
- **Activation triggers:**
  - Anthropic API returns a 5xx error or network timeout
  - Anthropic returns 429 (rate limit) or 529 (overloaded)
  - `ANTHROPIC_API_KEY` is not set or invalid
- **Used by:** `lib/ai/gemini.ts` → `researchTopicFallback()`, `generateDraftFallback()`, `generateSEOFallback()`
- **Detection:** Responses generated via fallback include the header `X-AI-Provider: gemini-fallback` for logging/monitoring

> **Note:** Gemini is intentionally NOT used as a primary model. It serves as a reliability net — the platform degrades gracefully rather than going down when Anthropic has issues.

---

## Image Generation Models

### FLUX Schnell — Starter Tier
- **Provider:** Black Forest Labs (via Replicate)
- **Speed:** 1–4 seconds | **Cost:** ~$0.003/image
- **Model ID:** `black-forest-labs/flux-schnell`

### FLUX Dev — Pro Tier
- **Provider:** Black Forest Labs (via Replicate)
- **Speed:** 3–10 seconds | **Cost:** ~$0.005/image
- **Model ID:** `black-forest-labs/flux-dev`

### FLUX Pro — Agency Tier
- **Provider:** Black Forest Labs (via Replicate)
- **Speed:** 10–20 seconds | **Cost:** ~$0.05/image
- **Model ID:** `black-forest-labs/flux-pro`

### Ideogram v2 — Text-in-Image (Auto-Selected)
- **Provider:** Ideogram AI (via Replicate)
- **Speed:** 5–10 seconds | **Cost:** ~$0.08/image
- **Auto-selected when:** post type is "Top 10", quote-focused, statistics, or infographic
- **Model ID:** `ideogram-ai/ideogram-v2`

---

## Developer Asset Generation (Google Imagen 4)

> Internal tool for generating production static assets (hero images, illustrations, section backgrounds). **NOT user-facing** — no credit deduction. Uses the same `GEMINI_API_KEY` as the Gemini fallback provider.

### Imagen 4 Standard
- **Provider:** Google (via `@google/genai` SDK)
- **Speed:** 5–15 seconds | **Cost:** ~$0.04/image
- **Model ID:** `imagen-4.0-generate-001`
- **Features:**
  - High-quality photorealistic and artistic image generation
  - 5 aspect ratios: 1:1, 16:9, 9:16, 4:3, 3:4
  - Negative prompt support
  - Up to 4 images per request
- **Used by:** `lib/ai/imagen.ts` → `generateImagenImage()`
- **Route:** `POST /api/ai/imagen` (auth required, rate limited, no credits)

### Imagen 4 Fast
- **Provider:** Google (via `@google/genai` SDK)
- **Speed:** 2–5 seconds | **Cost:** ~$0.02/image
- **Model ID:** `imagen-4.0-fast-generate-001`
- **Features:** Same as standard but optimized for quick iterations during asset creation
- **Used by:** `lib/ai/imagen.ts` → `generateImagenImage({ model: "fast" })`
- **Route:** `POST /api/ai/imagen`

### Developer UI
- **Page:** `/dashboard/dev/imagen` (protected under dashboard auth)
- **Features:** Prompt + negative prompt inputs, aspect ratio selector, model selector (standard/fast), image count (1–4), image preview grid with download and copy-base64 buttons, generation history

---

## Model Routing Summary

| Task | Primary | Fallback | File |
|------|---------|----------|------|
| Topic Research | Claude Haiku 4.5 | Gemini 2.5 Flash | `anthropic.ts` → `gemini.ts` |
| Blog Writing | Claude Sonnet 4.6 | Gemini 2.5 Flash | `anthropic.ts` → `gemini.ts` |
| SEO / Meta Tags | Claude Haiku 4.5 | Gemini 2.5 Flash | `anthropic.ts` → `gemini.ts` |
| Content Refresh/Audit | Gemini 2.5 Flash | — | `gemini.ts` (primary, free) |
| Image Prompts | Claude Haiku 4.5 | — | `anthropic.ts` |
| Image Generation | FLUX (tier-matched) | SDXL | `replicate.ts` |
| Text-in-Image | Ideogram v2 | — | `replicate.ts` |
| Asset Generation (Dev) | Imagen 4 (standard/fast) | — | `imagen.ts` |

---

## Cost Per Blog Post

**Starter Tier:**
- Research (Haiku): ~$0.008
- Writing (Sonnet): ~$0.043
- Image (FLUX Schnell): $0.003
- **Total: ~$0.054**

**Pro Tier:**
- Research (Haiku): ~$0.008
- Writing (Sonnet): ~$0.043
- Image (FLUX Dev): $0.005
- **Total: ~$0.056**

**Agency Tier:**
- Research (Haiku): ~$0.008
- Writing (Sonnet): ~$0.043
- Image (FLUX Pro): $0.05
- **Total: ~$0.101**

**With Text-in-Image (any tier):**
- Research + Writing: ~$0.051
- Image (Ideogram v2): $0.08
- **Total: ~$0.131**

---

## Model Performance

| Model | Speed | Quality | Cost | Role |
|-------|-------|---------|------|------|
| Claude Sonnet 4.6 | Fast | ⭐⭐⭐⭐⭐ | Medium | Primary — content writing |
| Claude Haiku 4.5 | Fastest | ⭐⭐⭐⭐ | Lowest | Primary — research, SEO |
| Gemini 2.5 Flash | Fast | ⭐⭐⭐⭐ | Low | Fallback — all tasks |
| FLUX Schnell | 1–4s | ⭐⭐⭐⭐ | Lowest | Starter image gen |
| FLUX Dev | 3–10s | ⭐⭐⭐⭐⭐ | Low | Pro image gen |
| FLUX Pro | 10–20s | ⭐⭐⭐⭐⭐ | Medium | Agency image gen |
| Ideogram v2 | 5–10s | ⭐⭐⭐⭐⭐ | Medium | Text-in-image |
| Imagen 4 Standard | 5–15s | ⭐⭐⭐⭐⭐ | Medium | Dev asset generation |
| Imagen 4 Fast | 2–5s | ⭐⭐⭐⭐ | Low | Dev asset iteration |

---

## Required Environment Variables

```
ANTHROPIC_API_KEY=    # Required — Claude Sonnet 4.6 + Haiku 4.5 (primary)
GEMINI_API_KEY=       # Required — Gemini 2.5 Flash (fallback) + Imagen 4 (dev assets)
REPLICATE_API_TOKEN=  # Required — FLUX + Ideogram (image generation)
```

> **Note:** `GEMINI_API_KEY` serves double duty — it powers both the Gemini 2.5 Flash fallback and the Imagen 4 developer asset generation tool. No additional API key is needed.

---

## Fallback Detection & Monitoring

When Gemini fallback is used, the API response includes:
```
X-AI-Provider: gemini-fallback
```

Monitor this header in your observability tooling (Axiom, Sentry, Vercel logs) to track how often the fallback is triggered. Frequent fallback activation indicates an upstream Anthropic issue or a need to review credit levels.
