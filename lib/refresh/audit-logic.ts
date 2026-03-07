import { WordPressBridge } from "../publish/wordpress-bridge"
import { GoogleGenerativeAI } from "@google/generative-ai"

export interface PostAuditResult {
    postId: number
    title: string
    status: 'up-to-date' | 'needs-refresh' | 'critical'
    reason?: string
    suggestedUpdates?: string[]
}

/**
 * Content Refresh Auditor
 * The "Goldmine" feature that identifies stale content
 */
export class ContentRefreshEngine {
    private wp: WordPressBridge

    constructor(wp: WordPressBridge) {
        this.wp = wp
    }

    /**
     * Audit a single post against current reality
     */
    async auditPost(postId: number, content: string, title: string): Promise<PostAuditResult> {
        console.log(`[Audit] Analyzing Post #${postId}: ${title}`)

        const apiKey = process.env.GEMINI_API_KEY
        if (!apiKey) throw new Error("GEMINI_API_KEY is not set — audit unavailable.")
        const genAI = new GoogleGenerativeAI(apiKey)
        const gemini = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

        const auditPrompt = `
        Analyze the following blog post content for factual accuracy as of today (Current Date: ${new Date().toLocaleDateString()}).
        
        Blog Title: ${title}
        Blog Content: ${content.substring(0, 5000)} // Analyzing first 5k chars for facts
        
        Tasks:
        1. Identify any statistics, dates, or factual claims that are likely outdated.
        2. Suggest 3 key areas for improvement or new research to add.
        3. Rate the "Staleness" of this post: 'up-to-date', 'needs-refresh', or 'critical'.
        
        Return ONLY a JSON object:
        {
            "status": "needs-refresh",
            "reason": "Stats from 2023 are present...",
            "suggestedUpdates": ["Update market cap data", "Add info about new regulations"]
        }
        `

        try {
            const result = await gemini.generateContent(auditPrompt)
            const responseText = result.response.text()
            const auditData = JSON.parse(responseText.replace(/```json|```/g, ""))

            return {
                postId,
                title,
                ...auditData
            }
        } catch (error) {
            console.error("[Audit Error]", error)
            return {
                postId,
                title,
                status: 'up-to-date',
                reason: "Audit failed to complete."
            }
        }
    }

    /**
     * Bulk sync and audit for a WP library
     */
    async syncAndAuditLibrary(maxPosts: number = 20) {
        const posts = await this.wp.fetchPosts({ per_page: maxPosts, page: 1 })
        const results: PostAuditResult[] = []

        for (const post of posts) {
            const audit = await this.auditPost(post.id, post.content.rendered, post.title.rendered)
            results.push(audit)
        }

        return results
    }
}
