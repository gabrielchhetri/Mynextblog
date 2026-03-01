import Replicate from "replicate"

if (!process.env.REPLICATE_API_TOKEN) {
    throw new Error("Missing REPLICATE_API_TOKEN environment variable")
}

export const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
})

export async function generateImage(prompt: string) {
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

    // Flux returns array of URLs (or streams depending on setting, but usually URLs for this model)
    // Cast to unknown first to avoid TS errors if types are strict
    return (output as string[])[0]
}
