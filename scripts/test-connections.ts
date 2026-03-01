
import dotenv from "dotenv"
import Anthropic from "@anthropic-ai/sdk"
import Replicate from "replicate"

dotenv.config({ path: ".env.local" })

async function testAnthropic() {
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
        console.log("ANTHROPIC: No API Key ❌")
        return
    }

    // Check user requested model "claude-4.5-sonnet"? 
    // Usually it's claude-3-5-sonnet-latest. Let's list models if we can or just try a generic generation.
    const anthropic = new Anthropic({ apiKey })

    console.log("ANTHROPIC: Testing connection...")

    const candidates = [
        "claude-4-5-sonnet-latest",
        "claude-4-5-sonnet-20250101",
        "claude-3-7-sonnet-latest",
        "claude-3-7-sonnet-20250101",
        "claude-3-5-sonnet-latest",
        "claude-3-5-sonnet-20241022",
        "claude-3-5-sonnet-20240620",
        "claude-3-sonnet-20240229",
        "claude-3-opus-20240229",
        "claude-3-haiku-20240307"
    ]

    for (const model of candidates) {
        process.stdout.write(`Testing ${model}... `)
        try {
            await anthropic.messages.create({
                model: model,
                max_tokens: 10,
                messages: [{ role: "user", content: "Hi" }]
            })
            console.log("Success ✅")
            return // Found one!
        } catch (error) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const e = error as any
            if (e.status === 404) {
                console.log("Not Found ❌")
            } else {
                console.log(`Error ${e.status} ⚠️`)
            }
        }
    }
}

async function testReplicate() {
    const apiKey = process.env.REPLICATE_API_TOKEN
    if (!apiKey) {
        console.log("REPLICATE: No API Token ❌")
        return
    }

    const replicate = new Replicate({ auth: apiKey })

    try {
        console.log("REPLICATE: Testing flux-schnell...")
        // Just check if we can access the model details or run a dummy prediction
        const model = await replicate.models.get("black-forest-labs", "flux-schnell")
        console.log(`REPLICATE: Success ✅ (Model: ${model.name})`)
    } catch (e) {
        console.log(`REPLICATE: Failed ❌ (${e instanceof Error ? e.message : 'Unknown error'})`)
    }
}

async function main() {
    await testAnthropic()
    await testReplicate()
}

main()
