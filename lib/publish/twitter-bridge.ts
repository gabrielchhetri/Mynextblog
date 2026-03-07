const FETCH_TIMEOUT_MS = 10_000

export interface TwitterConnection {
    token: string
}

export class TwitterBridge {
    private config: TwitterConnection

    constructor(config: TwitterConnection) {
        this.config = config
    }

    async testConnection(): Promise<{ success: boolean; message: string }> {
        try {
            // Twitter/X API v2 test
            // This normally requires OAuth 2.0 PKCE.
            // For a simple token test, we can try to get the current user.

            const response = await fetch("https://api.twitter.com/2/users/me", {
                headers: {
                    "Authorization": `Bearer ${this.config.token}`
                },
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            if (response.ok) {
                const data = await response.json()
                return { success: true, message: `Connected to X as @${data.data.username}` }
            } else {
                return { success: false, message: "Invalid or expired X token" }
            }
        } catch (error) {
            return { success: false, message: "Could not reach Twitter/X API" }
        }
    }
}
