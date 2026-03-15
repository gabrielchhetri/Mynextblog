/**
 * Optimize landing page assets: convert PNG → WebP, resize to web sizes.
 *
 * Usage: node scripts/optimize-landing-assets.mjs
 */

import sharp from "sharp"
import { readdir, unlink, stat } from "fs/promises"
import { join, dirname, parse } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const LANDING_DIR = join(__dirname, "..", "public", "landing")

// Target widths per asset (based on actual display sizes with 2x retina)
const SIZE_MAP = {
    "mascot-hero":         { width: 840, height: 1120 }, // displayed at 420x560
    "mascot-cta":          { width: 960, height: 540 },  // displayed at 480x270, 16:9
    "mascot-dashboard":    { width: 800, height: 450 },  // displayed at 400x225, 16:9
    "mascot-research":     { width: 360, height: 360 },  // displayed at 180x180
    "mascot-writing":      { width: 360, height: 360 },
    "mascot-images":       { width: 360, height: 360 },
    "mascot-seo":          { width: 360, height: 360 },
    "mascot-publishing":   { width: 360, height: 360 },
    "mascot-multilingual": { width: 440, height: 440 },  // displayed at 220x220
    "mascot-problem":      { width: 560, height: 560 },  // displayed at 280x280
    "mascot-templates":    { width: 360, height: 360 },
}

async function main() {
    console.log("🔧 Optimizing landing assets: PNG → WebP\n")

    const files = await readdir(LANDING_DIR)
    const pngs = files.filter(f => f.endsWith(".png"))

    let totalBefore = 0
    let totalAfter = 0

    for (const file of pngs) {
        const { name } = parse(file)
        const inputPath = join(LANDING_DIR, file)
        const outputPath = join(LANDING_DIR, `${name}.webp`)

        const beforeStat = await stat(inputPath)
        totalBefore += beforeStat.size

        const size = SIZE_MAP[name] || { width: 500, height: 500 }

        await sharp(inputPath)
            .resize(size.width, size.height, { fit: "cover" })
            .webp({ quality: 82 })
            .toFile(outputPath)

        const afterStat = await stat(outputPath)
        totalAfter += afterStat.size

        const beforeKB = (beforeStat.size / 1024).toFixed(0)
        const afterKB = (afterStat.size / 1024).toFixed(0)
        const ratio = ((1 - afterStat.size / beforeStat.size) * 100).toFixed(0)

        console.log(`  ${file} → ${name}.webp  (${beforeKB}KB → ${afterKB}KB, -${ratio}%)`)

        // Delete the original PNG
        await unlink(inputPath)
    }

    const beforeMB = (totalBefore / 1024 / 1024).toFixed(1)
    const afterMB = (totalAfter / 1024 / 1024).toFixed(1)
    const totalRatio = ((1 - totalAfter / totalBefore) * 100).toFixed(0)

    console.log(`\n✅ Done: ${beforeMB}MB → ${afterMB}MB (-${totalRatio}%)`)
    console.log(`   Deleted ${pngs.length} original PNGs`)
}

main().catch(err => { console.error(err); process.exit(1) })
