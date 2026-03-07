#!/usr/bin/env node
/**
 * scripts/generate-image.mjs
 * 
 * Generate images using Gemini (Imagen 3) and save to public/generated/
 * 
 * Usage:
 *   node scripts/generate-image.mjs "a modern dashboard UI hero illustration, purple gradient"
 *   node scripts/generate-image.mjs "abstract geometric background" --name hero-bg
 *   node scripts/generate-image.mjs "logo concept for a blog platform" --aspect 1:1
 */

import { writeFileSync, mkdirSync, existsSync } from "fs"
import { join } from "path"
import { config } from "dotenv"

// Load .env.local
config({ path: ".env.local" })

const API_KEY = process.env.GEMINI_API_KEY
if (!API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local")
  process.exit(1)
}

// Parse args
const args = process.argv.slice(2)
if (args.length === 0 || args[0] === "--help") {
  console.log(`
Usage: node scripts/generate-image.mjs "<prompt>" [options]

Options:
  --name <filename>    Output filename (without extension). Default: generated-<timestamp>
  --aspect <ratio>     Aspect ratio: 1:1, 16:9, 9:16, 4:3, 3:4. Default: 16:9
  --count <n>          Number of images to generate (1-4). Default: 1

Examples:
  node scripts/generate-image.mjs "futuristic blog dashboard illustration"
  node scripts/generate-image.mjs "abstract purple gradient waves" --name hero-bg --aspect 16:9
  node scripts/generate-image.mjs "icon set for content creation" --aspect 1:1 --count 4
`)
  process.exit(0)
}

const prompt = args[0]
let name = `generated-${Date.now()}`
let aspect = "16:9"
let count = 1

for (let i = 1; i < args.length; i++) {
  if (args[i] === "--name" && args[i + 1]) { name = args[++i] }
  if (args[i] === "--aspect" && args[i + 1]) { aspect = args[++i] }
  if (args[i] === "--count" && args[i + 1]) { count = Math.min(4, Math.max(1, parseInt(args[++i]))) }
}

const outputDir = join(process.cwd(), "public", "generated")
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true })
}

console.log(`\n🎨 Generating image with Gemini Imagen 4.0...`)
console.log(`   Prompt: "${prompt}"`)
console.log(`   Aspect: ${aspect}`)
console.log(`   Count:  ${count}\n`)

// Use Imagen 4.0 via REST API
const IMAGEN_URL = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`

try {
  const response = await fetch(IMAGEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      instances: [{ prompt }],
      parameters: {
        sampleCount: count,
        aspectRatio: aspect,
      },
    }),
  })

  if (!response.ok) {
    const errorBody = await response.text()
    throw new Error(`API returned ${response.status}: ${errorBody}`)
  }

  const data = await response.json()
  const predictions = data.predictions || []

  if (predictions.length === 0) {
    console.error("❌ No images returned. The prompt may have been blocked by safety filters.")
    console.error("   Try rephrasing your prompt.")
    process.exit(1)
  }

  for (let i = 0; i < predictions.length; i++) {
    const suffix = count > 1 ? `-${i + 1}` : ""
    const filename = `${name}${suffix}.png`
    const filepath = join(outputDir, filename)

    const buffer = Buffer.from(predictions[i].bytesBase64Encoded, "base64")
    writeFileSync(filepath, buffer)
    console.log(`✅ Saved: public/generated/${filename} (${(buffer.length / 1024).toFixed(1)} KB)`)
  }

  console.log(`\nDone! Images saved to public/generated/`)
} catch (err) {
  console.error(`❌ Error: ${err.message}`)
  
  if (err.message?.includes("404") || err.message?.includes("not found") || err.message?.includes("not supported")) {
    console.log("\n💡 Imagen 4.0 unavailable. Trying Gemini 2.0 Flash image generation...\n")
    
    // Fallback: Gemini 2.0 Flash with image generation
    const FLASH_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp-image-generation:generateContent?key=${API_KEY}`

    try {
      const flashResponse = await fetch(FLASH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Generate an image: ${prompt}` }] }],
          generationConfig: { responseModalities: ["IMAGE", "TEXT"] },
        }),
      })

      if (!flashResponse.ok) {
        throw new Error(`Flash API returned ${flashResponse.status}: ${await flashResponse.text()}`)
      }

      const flashData = await flashResponse.json()
      const parts = flashData.candidates?.[0]?.content?.parts || []

      let saved = 0
      for (const part of parts) {
        if (part.inlineData) {
          const suffix = saved > 0 ? `-${saved + 1}` : ""
          const ext = part.inlineData.mimeType?.includes("png") ? "png" : "webp"
          const filename = `${name}${suffix}.${ext}`
          const filepath = join(outputDir, filename)
          const buffer = Buffer.from(part.inlineData.data, "base64")
          writeFileSync(filepath, buffer)
          console.log(`✅ Saved: public/generated/${filename} (${(buffer.length / 1024).toFixed(1)} KB)`)
          saved++
        }
      }

      if (saved === 0) {
        console.error("❌ No image data in response. The model returned text only.")
      } else {
        console.log(`\nDone! ${saved} image(s) saved to public/generated/`)
      }
    } catch (fallbackErr) {
      console.error(`❌ Fallback also failed: ${fallbackErr.message}`)
      process.exit(1)
    }
  } else {
    process.exit(1)
  }
}
