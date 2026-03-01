export interface LinkedInConnection {
    token: string
}

export class LinkedInBridge {
    private config: LinkedInConnection

    constructor(config: LinkedInConnection) {
        this.config = config
    }

    async testConnection(): Promise<{ success: boolean; message: string }> {
        try {
            const response = await fetch("https://api.linkedin.com/v2/userinfo", {
                headers: {
                    "Authorization": `Bearer ${this.config.token}`
                }
            })

            if (response.ok) {
                const data = await response.json()
                return { success: true, message: `Connected as ${data.given_name} ${data.family_name}` }
            } else {
                return { success: false, message: "Invalid or expired LinkedIn token" }
            }
        } catch (error) {
            return { success: false, message: "Could not reach LinkedIn API" }
        }
    }
}
