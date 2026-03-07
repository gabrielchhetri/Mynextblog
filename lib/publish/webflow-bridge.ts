const FETCH_TIMEOUT_MS = 10_000

export interface WebflowConnection {
    token: string
    siteId: string
}

export class WebflowBridge {
    private config: WebflowConnection

    constructor(config: WebflowConnection) {
        this.config = config
    }

    async testConnection(): Promise<{ success: boolean; message: string }> {
        try {
            const response = await fetch(`https://api.webflow.com/v2/sites/${this.config.siteId}`, {
                headers: {
                    "Authorization": `Bearer ${this.config.token}`,
                    "accept-version": "2.0.0"
                },
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            })

            if (response.ok) {
                const data = await response.json()
                return { success: true, message: `Connected to site: ${data.displayName}` }
            } else {
                const error = await response.json()
                return { success: false, message: error.message || "Invalid site ID or token" }
            }
        } catch (error) {
            return { success: false, message: "Could not reach Webflow API" }
        }
    }
}
