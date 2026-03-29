import Replicate from "replicate"

let _replicate: Replicate | null = null

function getReplicateClient(): Replicate {
    if (!_replicate) {
        const token = process.env.REPLICATE_API_TOKEN
        if (!token) {
            throw new Error("Missing REPLICATE_API_TOKEN environment variable")
        }
        _replicate = new Replicate({ auth: token })
    }
    return _replicate
}

export async function generateImage(prompt: string) {
    const replicate = getReplicateClient()

    // Uses Flux Schnell for fast generation
    const output = await replicate.run("black-forest-labs/flux-schnell", {
        input: {
            prompt,
            go_fast: true,
            megapixels: "1",
            num_outputs: 1,
            aspect_ratio: "16:9",
            output_format: "webp",
            output_quality: 90
        }
    })

    // Replicate SDK v1+ returns FileOutput objects instead of plain URL strings.
    // FileOutput extends ReadableStream and has a .url() method returning the CDN URL.
    const results = output as unknown[]
    const first = results[0]
    if (!first) throw new Error("No image output from Replicate")

    // 1. Plain string URL (older SDK versions)
    if (typeof first === 'string') return first

    // 2. FileOutput object — extract URL
    if (typeof first === 'object' && first !== null) {
        // FileOutput.url() is a method that returns the URL string
        if (typeof (first as Record<string, unknown>).url === 'function') {
            const url = (first as { url: () => string }).url()
            console.log(`🖼️ [Replicate] Image URL (from .url()): ${url}`)
            return String(url)
        }
        // Some versions expose .url as a string property
        if (typeof (first as Record<string, unknown>).url === 'string') {
            const url = (first as { url: string }).url
            console.log(`🖼️ [Replicate] Image URL (from .url prop): ${url}`)
            return url
        }
        // FileOutput also has .toString() / href that returns the URL
        const str = String(first)
        if (str.startsWith('http')) {
            console.log(`🖼️ [Replicate] Image URL (from toString): ${str}`)
            return str
        }
    }

    // If we get here, something unexpected happened
    console.error(`🖼️ [Replicate] Unexpected output type:`, typeof first, JSON.stringify(first).slice(0, 200))
    throw new Error("Unexpected image output format from Replicate")
}

// Export for use by image-generator.ts
export { getReplicateClient }
