/**
 * Generate favicon matching the M-pen-nib logo (navy + violet theme)
 */

import { GoogleGenAI } from "@google/genai"
import { writeFile } from "fs/promises"
import { join, dirname } from "path"
import { fileURLToPath } from "url"
import { config } from "dotenv"

const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, "..", ".env.local") })

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const MODEL = "gemini-2.5-flash-image"
const ROOT_DIR = join(__dirname, "..")

const PROMPTS = [
    `App icon / favicon design: A bold letter "M" styled as a fountain pen nib — the two downstrokes of the M converge into a sharp pen tip at the bottom center, with a tiny ink dot below. Deep navy blue (#1E293B) for the letter, rich violet-purple (#7C3AED) for the pen nib detail. Clean white background. Must be clearly readable at 32x32 and 16x16 pixels. Flat vector style, no gradients, no shadows. Square format. Professional SaaS app icon quality.`,

    `Minimal app icon: Bold geometric "M" where the bottom of the letter forms a fountain pen nib shape. The M is deep navy (#1E293B), the nib tip has a violet (#7C3AED) accent. White background. Ultra-clean, works at tiny favicon sizes. No rounded corners, no background shape — just the M mark on white. Square format. Think Notion or Linear app icon simplicity.`,

    `Favicon / app icon: Stylized letter "M" that doubles as a pen nib icon. The strokes of the M taper down to a sharp writing point. Navy blue (#1E293B) base with a violet-purple (#7C3AED) ink flourish or droplet at the pen tip. Centered on white background. Bold, minimal, reads well at small sizes. Flat design. Square aspect ratio. Premium tech brand quality.`,
]

async function generate(prompt, index) {
    console.log(`\nGenerating favicon-match-${index}.png`)
    try {
        const response = await client.models.generateContent({
            model: MODEL,
            contents: prompt,
            config: { responseModalities: ["IMAGE", "TEXT"] },
        })
        const parts = response.candidates?.[0]?.content?.parts
        for (const part of parts || []) {
            if (part.inlineData) {
                const buf = Buffer.from(part.inlineData.data, "base64")
                const path = join(ROOT_DIR, "public", `favicon-match-${index}.png`)
                await writeFile(path, buf)
                console.log(`  Saved: ${path} (${(buf.length/1024).toFixed(0)}KB)`)
                return
            }
        }
        console.error(`  No image data`)
    } catch (e) {
        console.error(`  Failed: ${e.message}`)
    }
}

async function main() {
    console.log("Generating 3 favicon variations matching M-pen-nib theme...")
    for (let i = 0; i < PROMPTS.length; i++) {
        await generate(PROMPTS[i], i + 1)
    }
    console.log("\nDone! Check public/favicon-match-*.png")
}

main()
