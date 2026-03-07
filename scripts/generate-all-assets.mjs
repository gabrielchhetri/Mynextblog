#!/usr/bin/env node
/**
 * scripts/generate-all-assets.mjs
 * 
 * Batch-generates all image assets for the MyNextBlog redesign using Imagen 4.0.
 * Theme: Aurora (violet #8B5CF6 + teal #14B8A6 on blue-black #0A0A12)
 * 
 * Usage: node scripts/generate-all-assets.mjs
 */

import { writeFileSync, mkdirSync, existsSync } from "fs"
import { join } from "path"
import { config } from "dotenv"

config({ path: ".env.local" })

const API_KEY = process.env.GEMINI_API_KEY
if (!API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local")
  process.exit(1)
}

const IMAGEN_URL = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`

// Style guide prefix for consistent visual language
const STYLE = "minimalist modern SaaS illustration, dark background (#0A0A12), violet (#8B5CF6) and teal (#14B8A6) accent colors, clean geometric shapes, subtle gradients, professional, high quality, no text, no watermarks"

// ── Asset Definitions ─────────────────────────────────────────────────────────
const assets = [
  // ── OG / Social ──
  {
    name: "og-image",
    dir: "public",
    aspect: "16:9",
    prompt: `Abstract SaaS hero banner for a blog automation platform, flowing violet and teal gradient waves on dark background, ethereal light particles, modern tech aesthetic, ${STYLE}`
  },

  // ── Landing Page ──
  {
    name: "hero-illustration",
    dir: "public/images/landing/hero",
    aspect: "16:9",
    prompt: `Futuristic AI content creation dashboard floating in space, holographic UI panels showing blog posts, research data, and image generation, violet and teal glowing elements, isometric perspective, ${STYLE}`
  },
  {
    name: "cta-background",
    dir: "public/images/landing/cta",
    aspect: "16:9",
    prompt: `Abstract flowing gradient background, deep violet to teal color transition, subtle mesh gradient with glowing particles, dark space-like depth, perfect for overlaying text, ${STYLE}`
  },

  // ── Process Steps ──
  {
    name: "step-1-choose-topic",
    dir: "public/images/landing/process",
    aspect: "4:3",
    prompt: `Abstract illustration of topic discovery and keyword research, magnifying glass examining floating topic cards and search queries, violet glow highlights, ${STYLE}`
  },
  {
    name: "step-2-research",
    dir: "public/images/landing/process",
    aspect: "4:3",
    prompt: `Abstract illustration of AI-powered research, neural network nodes connecting data points, documents flowing into an intelligent processing core, teal accent glow, ${STYLE}`
  },
  {
    name: "step-3-writing",
    dir: "public/images/landing/process",
    aspect: "4:3",
    prompt: `Abstract illustration of AI writing and content generation, floating text blocks being assembled by light beams, a glowing pen creating content, violet and teal gradients, ${STYLE}`
  },
  {
    name: "step-4-images",
    dir: "public/images/landing/process",
    aspect: "4:3",
    prompt: `Abstract illustration of AI image generation, a canvas being painted by luminous brush strokes, photo frames materializing from particles of light, teal dominant glow, ${STYLE}`
  },
  {
    name: "step-5-export",
    dir: "public/images/landing/process",
    aspect: "4:3",
    prompt: `Abstract illustration of multi-platform publishing, content flying to multiple connected platforms represented by glowing portals, arrows branching outward, violet accent, ${STYLE}`
  },

  // ── Features ──
  {
    name: "bg-multilingual",
    dir: "public/images/landing/features",
    aspect: "16:9",
    prompt: `Abstract illustration of multilingual communication, floating language symbols and script characters from different languages interconnected by glowing lines, violet and teal, ${STYLE}`
  },
  {
    name: "bg-speed",
    dir: "public/images/landing/features",
    aspect: "16:9",
    prompt: `Abstract illustration of speed and performance, light trails and motion streaks, a speedometer or progress bar reaching maximum, glowing teal and violet acceleration lines, ${STYLE}`
  },

  // ── AI Models ──
  {
    name: "claude-sonnet",
    dir: "public/images/landing/ai-models",
    aspect: "1:1",
    prompt: `Abstract representation of a writing AI model, a glowing violet brain-like structure with text flowing from it, neural pathways illuminated, sophisticated and elegant, ${STYLE}`
  },
  {
    name: "claude-haiku",
    dir: "public/images/landing/ai-models",
    aspect: "1:1",
    prompt: `Abstract representation of a research AI model, a glowing teal eye scanning through data streams, information nodes connecting, analytical and precise, ${STYLE}`
  },
  {
    name: "flux-ai",
    dir: "public/images/landing/ai-models",
    aspect: "1:1",
    prompt: `Abstract representation of an image generation AI, a prism splitting light into colorful beams creating visual art, creative energy bursting, violet and teal palette, ${STYLE}`
  },

  // ── Stats Section ──
  {
    name: "creators",
    dir: "public/images/landing/stats",
    aspect: "1:1",
    prompt: `Abstract icon of community and creators, interconnected human silhouettes forming a network, glowing teal connections, ${STYLE}`
  },
  {
    name: "posts",
    dir: "public/images/landing/stats",
    aspect: "1:1",
    prompt: `Abstract icon of content generation, stacked blog post cards with subtle glow effects, violet highlight on the top card, floating upward, ${STYLE}`
  },
  {
    name: "rating",
    dir: "public/images/landing/stats",
    aspect: "1:1",
    prompt: `Abstract icon of quality rating, a glowing five-star constellation, golden-teal gradient stars against dark background, ${STYLE}`
  },

  // ── Scrollytelling ──
  {
    name: "discovery",
    dir: "public/scrollytelling",
    aspect: "16:9",
    prompt: `Abstract scene of content discovery, floating search bars and topic bubbles in a dark cosmic space, violet spotlight illuminating key topics, ${STYLE}`
  },
  {
    name: "writing",
    dir: "public/scrollytelling",
    aspect: "16:9",
    prompt: `Abstract scene of AI-assisted writing, paragraphs forming from swirling light particles, a glowing cursor creating flowing text, violet and teal streams, ${STYLE}`
  },
  {
    name: "seo",
    dir: "public/scrollytelling",
    aspect: "16:9",
    prompt: `Abstract scene of SEO optimization, rising chart lines, keyword tags floating upward, search engine ranking visualization, teal growth indicators on dark background, ${STYLE}`
  },

  // ── Dashboard Empty States ──
  {
    name: "empty-content",
    dir: "public/images/dashboard",
    aspect: "4:3",
    prompt: `Minimal illustration of an empty content library, a blank canvas with a subtle violet glow suggesting potential, a small sparkle icon inviting creation, very clean and sparse, ${STYLE}`
  },
  {
    name: "empty-calendar",
    dir: "public/images/dashboard",
    aspect: "4:3",
    prompt: `Minimal illustration of an empty calendar, a clean grid layout with one glowing teal dot suggesting a first scheduled post, inviting and optimistic, ${STYLE}`
  },
  {
    name: "empty-connections",
    dir: "public/images/dashboard",
    aspect: "4:3",
    prompt: `Minimal illustration of disconnected platforms, floating platform icons with dashed lines waiting to be connected, a central hub with violet glow, ${STYLE}`
  },
  {
    name: "empty-analytics",
    dir: "public/images/dashboard",
    aspect: "4:3",
    prompt: `Minimal illustration of empty analytics, a flat chart with no data yet, dotted line suggesting future growth upward, teal accent on the starting point, ${STYLE}`
  },
  {
    name: "onboarding-welcome",
    dir: "public/images/dashboard",
    aspect: "16:9",
    prompt: `Welcoming onboarding illustration for a SaaS platform, an open door with violet light streaming through, stepping into a futuristic workspace, inviting and warm, ${STYLE}`
  },

  // ── Auth Pages ──
  {
    name: "auth-pattern",
    dir: "public/images/auth",
    aspect: "9:16",
    prompt: `Abstract decorative side panel for a login page, vertical flowing gradient from deep violet to teal, subtle geometric grid pattern, mesh gradient orbs, dark and elegant, ${STYLE}`
  },

  // ── About Page ──
  {
    name: "about-hero",
    dir: "public/images/about",
    aspect: "16:9",
    prompt: `Abstract illustration of a team building innovative technology, interconnected human silhouettes collaborating around a central glowing project, violet and teal, ${STYLE}`
  },
  {
    name: "mission",
    dir: "public/images/about",
    aspect: "16:9",
    prompt: `Abstract illustration of a mission and vision, a glowing compass pointing toward a distant star, path of light leading forward, violet and teal gradient trail, ${STYLE}`
  },

  // ── Blog ──
  {
    name: "blog-default-featured",
    dir: "public/images/blog",
    aspect: "16:9",
    prompt: `Default blog post featured image, abstract flowing shapes with violet and teal gradients, subtle bokeh light effects, versatile and neutral enough for any topic, ${STYLE}`
  },

  // ── Payment ──
  {
    name: "payment-success",
    dir: "public/images/payment",
    aspect: "4:3",
    prompt: `Celebration illustration, a glowing checkmark made of violet light particles, confetti-like teal and gold sparks radiating outward, joyful and triumphant, ${STYLE}`
  },
  {
    name: "payment-failure",
    dir: "public/images/payment",
    aspect: "4:3",
    prompt: `Gentle error illustration, a softly glowing exclamation mark, subtle rose-colored accents on dark background, non-alarming and reassuring, ${STYLE}`
  },
]

// ── Generation Loop ──────────────────────────────────────────────────────────

const DELAY_MS = 3000 // Delay between requests to avoid rate limits
const sleep = (ms) => new Promise(r => setTimeout(r, ms))

console.log(`\n🎨 MyNextBlog Asset Generator — Aurora Theme`)
console.log(`   Total assets to generate: ${assets.length}`)
console.log(`   Output: Each asset saved to its target directory\n`)
console.log(`${"─".repeat(60)}\n`)

let success = 0
let failed = 0
const failures = []

for (let i = 0; i < assets.length; i++) {
  const asset = assets[i]
  const outputDir = join(process.cwd(), asset.dir)
  
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true })
  }

  const filepath = join(outputDir, `${asset.name}.png`)
  console.log(`[${i + 1}/${assets.length}] Generating: ${asset.dir}/${asset.name}.png (${asset.aspect})`)

  try {
    const response = await fetch(IMAGEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        instances: [{ prompt: asset.prompt }],
        parameters: {
          sampleCount: 1,
          aspectRatio: asset.aspect,
        },
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      throw new Error(`API ${response.status}: ${errorBody.substring(0, 200)}`)
    }

    const data = await response.json()
    const predictions = data.predictions || []

    if (predictions.length === 0) {
      throw new Error("No predictions returned (safety filter?)")
    }

    const buffer = Buffer.from(predictions[0].bytesBase64Encoded, "base64")
    writeFileSync(filepath, buffer)
    console.log(`   ✅ Saved (${(buffer.length / 1024).toFixed(1)} KB)\n`)
    success++
  } catch (err) {
    console.log(`   ❌ Failed: ${err.message}\n`)
    failed++
    failures.push({ name: asset.name, error: err.message })
  }

  // Rate limit delay (skip on last item)
  if (i < assets.length - 1) {
    await sleep(DELAY_MS)
  }
}

console.log(`\n${"─".repeat(60)}`)
console.log(`\n📊 Generation Complete`)
console.log(`   ✅ Success: ${success}/${assets.length}`)
console.log(`   ❌ Failed:  ${failed}/${assets.length}`)

if (failures.length > 0) {
  console.log(`\n   Failed assets:`)
  for (const f of failures) {
    console.log(`   - ${f.name}: ${f.error.substring(0, 100)}`)
  }
}

console.log(`\nAll assets saved to their target directories under public/`)
