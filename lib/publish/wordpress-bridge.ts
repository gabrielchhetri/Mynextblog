const FETCH_TIMEOUT_MS = 10_000

export type WPAuthMethod = "native_plugin" | "app_password"

export interface WPConnection {
    url: string
    username?: string
    applicationPassword?: string
    apiKey?: string // For native plugin
    authMethod: WPAuthMethod
}

export interface WPPost {
    title: string
    content: string
    status: "draft" | "publish"
    categories?: number[]
    tags?: number[]
    featuredMediaId?: number
}

/**
 * WordPress Bridge
 * Implements one-click connect logic and standard REST API publishing
 */
export class WordPressBridge {
    private config: WPConnection

    constructor(config: WPConnection) {
        this.config = config
    }

    /**
     * Test the connection to the WordPress site
     */
    async testConnection(): Promise<{ success: boolean; message: string }> {
        try {
            const response = await fetch(`${this.config.url}/wp-json/wp/v2/users/me`, {
                headers: this.getAuthHeaders(),
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            if (response.ok) {
                return { success: true, message: "Connected successfully" }
            } else {
                const error = await response.json()
                return { success: false, message: error.message || "Authentication failed" }
            }
        } catch (error) {
            return { success: false, message: "Could not reach WordPress site. Ensure URL is correct and REST API is enabled." }
        }
    }

    /**
     * Publish content to WordPress
     */
    async publishPost(post: WPPost): Promise<{ success: boolean; postId?: number; url?: string; error?: string }> {
        try {
            const response = await fetch(`${this.config.url}/wp-json/wp/v2/posts`, {
                method: "POST",
                headers: {
                    ...this.getAuthHeaders(),
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(post),
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            const data = await response.json()
            if (response.ok) {
                return { success: true, postId: data.id, url: data.link }
            } else {
                return { success: false, error: data.message || "Failed to publish post" }
            }
        } catch (error) {
            return { success: false, error: "Network error during publishing" }
        }
    }

    /**
     * Fetch existing posts (for Content Refresh feature)
     */
    async fetchPosts(params: { per_page: number; page: number } = { per_page: 10, page: 1 }) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const query = new URLSearchParams(params as any).toString()
        const response = await fetch(`${this.config.url}/wp-json/wp/v2/posts?${query}`, {
            headers: this.getAuthHeaders(),
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        })
        return response.json()
    }

    private getAuthHeaders(): Record<string, string> {
        if (this.config.authMethod === "app_password") {
            const auth = Buffer.from(`${this.config.username}:${this.config.applicationPassword}`).toString("base64")
            return { "Authorization": `Basic ${auth}` }
        } else {
            // Placeholder for native plugin header (e.g., custom X-MyNextBlog-API-Key)
            return { "X-MyNextBlog-API-Key": this.config.apiKey || "" }
        }
    }
}
