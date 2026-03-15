/**
 * Generate landing page 3D mascot assets using Nano Banana 2 (Gemini 3.1 Flash Image)
 *
 * Prerequisites:
 *   GEMINI_API_KEY must be set in your .env.local
 *
 * Usage:
 *   node scripts/generate-landing-assets.mjs
 *
 * This generates high-quality 3D mascot renders for each landing section.
 * Images are saved to public/landing/ at 2K resolution.
 */

import { GoogleGenAI } from "@google/genai"
import { writeFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import { join, dirname } from "path"
import { fileURLToPath } from "url"
import { config } from "dotenv"

// Load .env.local
const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, "..", ".env.local") })

if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY is not set. Add it to .env.local")
    process.exit(1)
}

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const NANO_BANANA_2 = "gemini-3.1-flash-image-preview"

const OUTPUT_DIR = join(__dirname, "..", "public", "landing")

// ────────────────────────────────────────────────
// Base character description for consistency
// ────────────────────────────────────────────────
const CHARACTER = `A cute, friendly 3D rendered robot character. The robot has a compact rounded body with a matte white and soft lavender color scheme. It has a smooth dome-shaped head with a rounded visor-screen face that displays simple expressive eyes. Small rounded antenna on top. Short stubby arms and legs. The design is clean, minimal, and toy-like — similar to a high-end vinyl collectible figure. The robot has subtle violet-purple LED accent glows on its joints and chest. Pixar-quality 3D render, studio lighting with soft shadows, clean white-to-light-gray gradient background. Professional product photography style. No text, no watermarks.`

// ────────────────────────────────────────────────
// Asset definitions — each generates one image
// ────────────────────────────────────────────────
const ASSETS = [
    {
        filename: "mascot-hero.png",
        aspect_ratio: "3:4",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is standing confidently with a slight wave gesture (one hand raised in a friendly hello). Around the robot, there are floating holographic blog post cards, a glowing fountain pen, and tiny sparkle particles emanating from its chest panel. The robot looks welcoming and intelligent. Full-body centered shot. The background is a clean, seamless off-white studio backdrop. Ultra high detail, crisp 3D render.`,
    },
    {
        filename: "mascot-research.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is sitting at a tiny minimalist white desk, looking through a small magnifying glass at floating holographic data panels and research documents. It has a focused, curious expression on its visor face (squinting eyes emoji). Small floating charts, search icons, and document icons orbit around its head. Side angle 3/4 view. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-writing.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is typing enthusiastically on a floating holographic keyboard. Glowing blog post content streams appear in the air in front of it — lines of text materializing as light particles. The robot has a focused, creative expression (determined eyes). A small glowing violet pen icon floats beside it. Dynamic composition with energy particles. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-images.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is painting on a floating holographic canvas using a small glowing paintbrush. Beautiful colorful image frames and photographs orbit around the robot like a gallery. The robot has a happy, artistic expression (smiling eyes). Small paint splatters of violet and teal colors float around. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-publishing.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is pressing a large glowing rocket-launch button on a pedestal. A stylized rocket made of blog post pages launches upward, leaving a trail of violet and teal sparkles. The robot has an excited, triumphant expression (star eyes). Platform logos (simple generic icons representing WordPress, Ghost, Medium) float in small bubbles around the scene. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-seo.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is standing next to a large holographic analytics dashboard showing upward-trending bar charts and line graphs in violet and teal colors. The robot is wearing tiny round glasses and pointing at the charts with a scholarly pose. Small floating SEO keywords and green checkmark icons orbit the scene. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-multilingual.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is surrounded by floating speech bubbles containing greetings in different languages — "Hello", "Hola", "Bonjour", "Hallo", "Olá", "नमस्ते". The robot has a happy, welcoming expression and is gesturing with both hands open. Each speech bubble has a soft glow in a different color (violet, teal, gold, sky blue, rose, green). Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-templates.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot stands among a neat fan-spread display of floating blog template cards — each card shows a different clean layout design in miniature. The robot is organizing the templates like a card dealer, with a satisfied, proud expression. The template cards have subtle violet borders and cast soft shadows. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-cta.png",
        aspect_ratio: "16:9",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is in an excited, celebratory pose — both arms raised in the air in a "let's go!" gesture with confetti and sparkles raining down. Small stars and firework particles in violet and teal colors burst from around the robot. The robot has the happiest expression possible (big sparkle eyes and a wide smile indicator on its visor). Dynamic, energetic composition. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-problem.png",
        aspect_ratio: "1:1",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is standing confidently with arms crossed and a slightly smug but friendly expression, next to a large "X" mark over a pile of messy, scattered generic blog post papers and a broken clock. The robot radiates calm efficiency while the background chaos represents old-fashioned content creation. Small violet glow emanates from the robot like an aura of competence. Clean white studio background. Ultra detailed 3D render.`,
    },
    {
        filename: "mascot-dashboard.png",
        aspect_ratio: "16:9",
        resolution: "2K",
        prompt: `${CHARACTER} The robot is sitting at a modern floating workspace desk, using a holographic multi-screen setup showing a beautiful blog dashboard interface. The screens display content analytics, draft lists, and publishing controls in violet and teal UI colors. The robot looks focused and productive, with one hand on a holographic mouse. The workspace is clean and futuristic. Clean white studio background. Ultra high detail 3D render, wide composition.`,
    },
]

// ────────────────────────────────────────────────
// Generation logic
// ────────────────────────────────────────────────
async function generateAsset(asset) {
    const { filename, aspect_ratio, resolution, prompt } = asset

    console.log(`\n🎨 Generating: ${filename}`)
    console.log(`   Aspect: ${aspect_ratio}, Resolution: ${resolution}`)
    console.log(`   Prompt: ${prompt.substring(0, 120)}...`)

    const startTime = Date.now()

    const response = await client.models.generateContent({
        model: NANO_BANANA_2,
        contents: prompt,
        config: {
            responseModalities: ["IMAGE"],
            imageConfig: {
                aspectRatio: aspect_ratio,
                imageSize: resolution,
            },
        },
    })

    // Extract base64 image from response
    const parts = response.candidates?.[0]?.content?.parts
    if (!parts) {
        throw new Error(`No parts in response for ${filename} — prompt may have been blocked`)
    }

    let imageBuffer = null
    for (const part of parts) {
        if (part.inlineData) {
            imageBuffer = Buffer.from(part.inlineData.data, "base64")
            break
        }
    }

    if (!imageBuffer) {
        throw new Error(`No image data returned for ${filename}`)
    }

    const outputPath = join(OUTPUT_DIR, filename)
    await writeFile(outputPath, imageBuffer)

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
    const sizeKB = (imageBuffer.length / 1024).toFixed(0)

    console.log(`   ✅ Saved: ${outputPath} (${sizeKB}KB, ${elapsed}s)`)

    return { filename, size: imageBuffer.length, elapsed }
}

async function main() {
    console.log("╔══════════════════════════════════════════════════╗")
    console.log("║  MyNextBlog Landing Asset Generator                   ║")
    console.log("║  Model: Nano Banana 2 (gemini-3.1-flash-image) — 2K  ║")
    console.log("╚══════════════════════════════════════════════════════════╝")

    // Ensure output directory exists
    if (!existsSync(OUTPUT_DIR)) {
        await mkdir(OUTPUT_DIR, { recursive: true })
        console.log(`📁 Created: ${OUTPUT_DIR}`)
    }

    const results = []
    const errors = []

    for (const asset of ASSETS) {
        try {
            const result = await generateAsset(asset)
            results.push(result)
        } catch (err) {
            console.error(`   ❌ Failed: ${asset.filename} — ${err.message}`)
            errors.push({ filename: asset.filename, error: err.message })
        }
    }

    // Summary
    console.log("\n═══════════════════════════════════════════")
    console.log(`✅ Generated: ${results.length}/${ASSETS.length} assets`)
    if (errors.length > 0) {
        console.log(`❌ Failed: ${errors.length}`)
        errors.forEach((e) => console.log(`   • ${e.filename}: ${e.error}`))
    }

    const totalSize = results.reduce((sum, r) => sum + r.size, 0)
    console.log(`💾 Total size: ${(totalSize / 1024 / 1024).toFixed(1)}MB`)
    console.log(`📂 Output: ${OUTPUT_DIR}`)
    console.log("═══════════════════════════════════════════\n")
}

main().catch((err) => {
    console.error("Fatal error:", err)
    process.exit(1)
})
