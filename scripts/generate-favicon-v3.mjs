/**
 * Generate favicon closely matching logo-v2-1's M pen nib style
 */

import { GoogleGenAI } from "@google/genai"
import { writeFile, readFile } from "fs/promises"
import { join, dirname } from "path"
import { fileURLToPath } from "url"
import { config } from "dotenv"

const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, "..", ".env.local") })

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const MODEL = "gemini-2.5-flash-image"
const ROOT_DIR = join(__dirname, "..")

// Read the logo image to use as reference
async function getLogoBase64() {
    const logoPath = join(ROOT_DIR, "public", "logo-v2-1.png")
    const buf = await readFile(logoPath)
    return buf.toString("base64")
}

const PROMPTS = [
    `Look at this logo. Extract ONLY the stylized "M" letter with pen nib from it and create a clean favicon/app icon version. Keep the exact same M shape, the same pen nib at the bottom, the same navy blue (#1E293B) and violet-purple (#7C3AED) colors, and the same ink flourish. Just the M mark isolated on a white background — no other text. Square format. Clean edges suitable for a 32x32 favicon.`,

    `Based on this logo, create a standalone app icon using only the "M" pen nib mark from the left side. Replicate the exact same letter style, proportions, and colors (navy + violet). Center the M mark on a clean white background. No text, no wordmark — just the isolated M with pen nib icon. Square format, flat vector style.`,

    `Create a favicon version of this logo's "M" letter mark. The M has downstrokes that form a fountain pen nib with a violet ink detail. Copy the exact same design language — same stroke weights, same navy-violet color split, same pen nib shape at the bottom center. Isolated on white, square format, minimal. This should look like it belongs to the same brand as this wordmark.`,
]

async function generate(prompt, index, logoBase64) {
    console.log(`\nGenerating favicon-v3-${index}.png`)
    try {
        const response = await client.models.generateContent({
            model: MODEL,
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            inlineData: {
                                mimeType: "image/png",
                                data: logoBase64,
                            },
                        },
                        { text: prompt },
                    ],
                },
            ],
            config: { responseModalities: ["IMAGE", "TEXT"] },
        })
        const parts = response.candidates?.[0]?.content?.parts
        for (const part of parts || []) {
            if (part.inlineData) {
                const buf = Buffer.from(part.inlineData.data, "base64")
                const path = join(ROOT_DIR, "public", `favicon-v3-${index}.png`)
                await writeFile(path, buf)
                console.log(`  Saved: ${path} (${(buf.length / 1024).toFixed(0)}KB)`)
                return
            }
        }
        console.error(`  No image data`)
    } catch (e) {
        console.error(`  Failed: ${e.message}`)
    }
}

async function main() {
    console.log("Generating favicons matching logo-v2-1 M style...")
    const logoBase64 = await getLogoBase64()
    console.log("Using logo-v2-1.png as reference image")
    for (let i = 0; i < PROMPTS.length; i++) {
        await generate(PROMPTS[i], i + 1, logoBase64)
    }
    console.log("\nDone!")
}

main()
