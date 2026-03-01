
import dotenv from "dotenv"

// Load env vars from .env.local
dotenv.config({ path: ".env.local" })

async function main() {
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY
    if (!apiKey) {
        console.error("No API key found")
        return
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`

    // Mask key for logging
    console.log("Fetching model list from:", url.replace(apiKey, "HIDDEN_KEY"))

    try {

        const response = await fetch(url)
        const data = await response.json()

        if (data.models) {
            console.log("AVAILABLE MODELS (Filtered):")
            data.models.forEach((m: { name: string }) => {
                if (m.name.includes("gemini")) {
                    console.log(`- ${m.name}`)
                }
            })
        } else {
            console.log("No models found. API Response:", JSON.stringify(data, null, 2))
        }
    } catch (error) {
        console.error("Fetch error:", error)
    }
}

main()
