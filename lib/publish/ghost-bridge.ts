import { createHmac } from "crypto"

const FETCH_TIMEOUT_MS = 10_000

export interface GhostConnection {
    url: string
    apiKey: string // format: "id:secret"
}

export class GhostBridge {
    private config: GhostConnection

    constructor(config: GhostConnection) {
        this.config = config
    }

    async testConnection(): Promise<{ success: boolean; message: string }> {
        try {
            const url = this.config.url.replace(/\/$/, "")
            const response = await fetch(`${url}/ghost/api/admin/site/`, {
                headers: {
                    "Authorization": `Ghost ${this.createToken()}`,
                    "Content-Type": "application/json"
                },
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            if (response.ok) {
                const data = await response.json()
                return { success: true, message: `Connected to Ghost: ${data.site.title}` }
            } else {
                const error = await response.json()
                return { success: false, message: error.errors?.[0]?.message || "Invalid API key or URL" }
            }
        } catch {
            return { success: false, message: "Could not reach Ghost API. Ensure URL is correct." }
        }
    }

    /**
     * Generate a Ghost Admin API JWT token.
     * The apiKey is in "id:secret" format. The secret is hex-encoded.
     * JWT: header={alg:HS256, typ:JWT, kid:id}, payload={iat, exp, aud:/admin/}
     */
    private createToken(): string {
        const [id, secret] = this.config.apiKey.split(":")
        if (!id || !secret) throw new Error("Invalid Ghost API key format (expected id:secret)")

        const secretBytes = Buffer.from(secret, "hex")

        // Build JWT manually (Ghost requires kid in header)
        const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT", kid: id })).toString("base64url")
        const now = Math.floor(Date.now() / 1000)
        const payload = Buffer.from(JSON.stringify({ iat: now, exp: now + 300, aud: "/admin/" })).toString("base64url")

        const signature = createHmac("sha256", secretBytes)
            .update(`${header}.${payload}`)
            .digest("base64url")

        return `${header}.${payload}.${signature}`
    }

    async publishPost(post: { title: string; html: string; tags?: string[]; status?: "draft" | "published" }) {
        const url = this.config.url.replace(/\/$/, "")
        const response = await fetch(`${url}/ghost/api/admin/posts/`, {
            method: "POST",
            headers: {
                "Authorization": `Ghost ${this.createToken()}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                posts: [{
                    title: post.title,
                    html: post.html,
                    tags: post.tags?.map(t => ({ name: t })) || [],
                    status: post.status || "draft"
                }]
            }),
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        })

        if (!response.ok) {
            const err = await response.json()
            throw new Error(err.errors?.[0]?.message || "Failed to publish to Ghost")
        }

        return await response.json()
    }
}
