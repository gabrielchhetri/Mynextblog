/**
 * Generate wordmark logo (letter + graphic) and favicon using Gemini image generation
 *
 * Prerequisites:
 *   GEMINI_API_KEY must be set in your .env.local
 *
 * Usage:
 *   node scripts/generate-logo.mjs
 *
 * Outputs:
 *   public/logo-v2-1.png ... public/logo-v2-6.png  (6 wordmark variations)
 *   public/favicon-v2-1.png ... public/favicon-v2-3.png (3 favicon variations)
 *
 * After generation, pick the best one and rename to:
 *   public/logo-mark.webp (optimize with sharp)
 *   app/icon.png (favicon)
 */

import { GoogleGenAI } from "@google/genai"
import { writeFile } from "fs/promises"
import { join, dirname } from "path"
import { fileURLToPath } from "url"
import { config } from "dotenv"

const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, "..", ".env.local") })

if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set. Add it to .env.local")
    process.exit(1)
}

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const MODEL = "gemini-2.5-flash-image"

const ROOT_DIR = join(__dirname, "..")

// --- WORDMARK LOGO PROMPTS (Letter + Graphic) ---

const LOGO_PROMPTS = [
    // Concept A: "M" with integrated pen nib / writing stroke
    `Professional logo design for a SaaS company called "MyNextBlog". The logo is a wordmark where the letter "M" is stylized as a creative graphic — the downstrokes of the M transform into a fountain pen nib at the bottom, with a small ink droplet or flourish. The rest of the word "yNextBlog" is set in a clean, modern sans-serif typeface. Colors: deep navy blue (#1E293B) for the text, with the pen nib detail in a rich violet-purple (#7C3AED). Rendered on a clean white background. High-end, Silicon Valley startup quality. Flat design, no gradients, no 3D effects. Think Stripe, Linear, or Vercel level of polish.`,

    // Concept B: "M" with ascending arrow / rocket element
    `Professional logo design for a tech startup called "MyNextBlog". Wordmark style where the letter "M" is designed as a bold geometric mark — the right stroke of the M extends upward into a sleek upward arrow or rocket trail, symbolizing growth and publishing. The word "yNextBlog" follows in a premium geometric sans-serif font. Color scheme: black (#0F172A) text with the arrow element in electric blue (#3B82F6). Clean white background. Minimal, sophisticated, tech-forward. Comparable to logos like Notion, Figma, or Arc browser. No shadows, no outlines, pure flat vector style.`,

    // Concept C: "N" with cursor/spark element
    `Professional SaaS logo for "MyNextBlog". The "N" letter in "Next" is the hero element — it's designed with a text cursor blinking inside it or a small AI sparkle/star integrated at the top-right corner of the N. "My" is in lighter weight, "Next" is bold, "Blog" is in a complementary accent color. Typography: geometric sans-serif like Inter or Satoshi. Colors: charcoal (#18181B) for My and Blog, deep indigo (#4F46E5) for Next with the spark element. White background. Ultra-clean, minimal, premium. No bevels, no 3D, no illustrations — just pure typographic excellence with one clever detail.`,

    // Concept D: Bracket/code style with writing element
    `Professional logo for an AI writing platform called "MyNextBlog". The logo combines code and writing aesthetics — angle brackets < > frame a stylized pen icon or quill, with "MyNextBlog" written next to it in a sharp, modern monospace-inspired font. The brackets and pen form a unified logomark. Colors: slate gray (#334155) for text, teal-cyan (#0D9488) for the brackets and pen. White background. Developer-tool aesthetic meets content creation. Think GitHub Copilot meets Medium branding. Flat, vector, professional.`,

    // Concept E: "B" with chat/AI bubble
    `Sleek logo for "MyNextBlog" — an AI blogging platform. The final letter "B" in Blog is creatively designed as a speech bubble or AI chat icon, with small dots or lines suggesting AI generation inside. The rest of the wordmark uses a bold, rounded sans-serif font. Colors: warm charcoal (#1C1917) for "MyNext", vibrant coral-orange (#F97316) for "Blog" with the AI bubble detail. Clean white background. Playful yet professional — like Jasper AI or Copy.ai branding quality. Flat design, no gradients.`,

    // Concept F: Abstract "MNB" monogram
    `Minimalist monogram logo combining the letters M, N, and B for a company called "MyNextBlog". The three letters are cleverly interlocked or overlapping to form a single cohesive geometric mark. The monogram sits to the left of the full wordmark "MyNextBlog" in clean Helvetica-style type. Colors: black (#000000) monogram with one accent element in violet (#8B5CF6). White background. Extremely refined and minimal — think Airbnb, IBM, or HBO level monogram design. No decorative elements, pure geometry.`,
]

// --- FAVICON PROMPTS ---

const FAVICON_PROMPTS = [
    `App icon / favicon: A bold, stylized letter "M" with one stroke forming an upward pen nib. Solid deep violet (#7C3AED) on white background. Must read clearly at 32x32 and 16x16 pixels. Extremely simple, maximum 2 colors. Flat vector style. Square format.`,

    `App icon / favicon: Abstract "M" letterform where the center peak has a small spark/star at the tip, suggesting AI. Solid indigo (#4F46E5) on white. Ultra-simple, works at tiny sizes. No gradients, no 3D. Square.`,

    `App icon / favicon: Bold geometric "M" with a text cursor integrated into the design. Deep blue-black (#1E293B) on white background. Pixel-perfect clarity at small sizes. Minimal, one shape, one color. Square format.`,
]

async function generateImage(prompt, filenamePrefix, index) {
    console.log(`\nGenerating: ${filenamePrefix}-${index}.png`)

    try {
        const startTime = Date.now()

        const response = await client.models.generateContent({
            model: MODEL,
            contents: prompt,
            config: {
                responseModalities: ["IMAGE", "TEXT"],
            },
        })

        const parts = response.candidates?.[0]?.content?.parts
        if (!parts) {
            throw new Error("No parts in response — prompt may have been blocked")
        }

        let imageBuffer = null
        for (const part of parts) {
            if (part.inlineData) {
                imageBuffer = Buffer.from(part.inlineData.data, "base64")
                break
            }
        }

        if (!imageBuffer) {
            throw new Error("No image data returned")
        }

        const outputPath = join(ROOT_DIR, "public", `${filenamePrefix}-${index}.png`)
        await writeFile(outputPath, imageBuffer)

        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
        const sizeKB = (imageBuffer.length / 1024).toFixed(0)

        console.log(`  Saved: ${outputPath} (${sizeKB}KB, ${elapsed}s)`)
        return { filename: `${filenamePrefix}-${index}.png`, size: imageBuffer.length }
    } catch (err) {
        console.error(`  Failed: ${filenamePrefix}-${index}.png — ${err.message}`)
        return null
    }
}

async function main() {
    console.log("===========================================")
    console.log("  MyNextBlog Wordmark Logo Generator")
    console.log("  Model:", MODEL)
    console.log("  Generating 6 logo + 3 favicon concepts")
    console.log("===========================================")

    // Generate 6 wordmark logo variations
    console.log("\n--- Wordmark Logo Variations ---")
    const logoResults = []
    for (let i = 0; i < LOGO_PROMPTS.length; i++) {
        const result = await generateImage(LOGO_PROMPTS[i], "logo-v2", i + 1)
        if (result) logoResults.push(result)
    }

    // Generate 3 favicon variations
    console.log("\n--- Favicon Variations ---")
    const faviconResults = []
    for (let i = 0; i < FAVICON_PROMPTS.length; i++) {
        const result = await generateImage(FAVICON_PROMPTS[i], "favicon-v2", i + 1)
        if (result) faviconResults.push(result)
    }

    console.log("\n===========================================")
    console.log(`Generated: ${logoResults.length} logos, ${faviconResults.length} favicons`)
    console.log("Output: public/")
    console.log("\nConcepts:")
    console.log("  logo-v2-1: M with pen nib (navy + violet)")
    console.log("  logo-v2-2: M with arrow/rocket (black + blue)")
    console.log("  logo-v2-3: N with cursor/spark (charcoal + indigo)")
    console.log("  logo-v2-4: Brackets + pen (slate + teal)")
    console.log("  logo-v2-5: B as AI bubble (charcoal + coral)")
    console.log("  logo-v2-6: MNB monogram (black + violet)")
    console.log("\nNext steps:")
    console.log("1. Review all variations in public/")
    console.log("2. Pick the best logo and favicon")
    console.log("3. Rename to public/logo-mark.webp and app/icon.png")
    console.log("===========================================\n")
}

main().catch((err) => {
    console.error("Fatal error:", err)
    process.exit(1)
})
