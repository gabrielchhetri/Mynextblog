const FETCH_TIMEOUT_MS = 10_000

export interface MediumConnection {
    token: string
}

export class MediumBridge {
    private config: MediumConnection

    constructor(config: MediumConnection) {
        this.config = config
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async testConnection(): Promise<{ success: boolean; message: string; user?: any }> {
        try {
            const response = await fetch("https://api.medium.com/v1/me", {
                headers: {
                    "Authorization": `Bearer ${this.config.token}`,
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            const data = await response.json()
            if (response.ok) {
                return {
                    success: true,
                    message: `Connected as ${data.data.username}`,
                    user: data.data
                }
            } else {
                return { success: false, message: data.errors?.[0]?.message || "Invalid token" }
            }
        } catch (error) {
            return { success: false, message: "Could not reach Medium API" }
        }
    }

    async publishPost(userId: string, post: { title: string; content: string; tags?: string[]; canonicalUrl?: string }) {
        // Implementation for Medium post creation
    }
}
