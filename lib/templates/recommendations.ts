import { BlogTemplate } from "./registry"

export function getRecommendedTemplates(
    templates: BlogTemplate[],
    topic: string,
    audience: string
): string[] {
    // Simple heuristic-based scoring
    // In a real app, this could use embeddings or LLM classification

    const scores = new Map<string, number>()
    const normalizedTopic = topic.toLowerCase()
    const normalizedAudience = audience.toLowerCase()

    templates.forEach(template => {
        let score = 0

        // 1. Keyword Matching in Tags/Description
        const keywords = [...template.tags, template.category]
        keywords.forEach(tag => {
            if (normalizedTopic.includes(tag.toLowerCase())) score += 2
            if (normalizedAudience.includes(tag.toLowerCase())) score += 2
        })

        // 2. Specific Heuristics
        if (normalizedTopic.includes('tech') || normalizedTopic.includes('code') || normalizedTopic.includes('program')) {
            if (template.id === 'velocity' || template.id === 'neon') score += 5
        }

        if (normalizedTopic.includes('guide') || normalizedTopic.includes('how to') || normalizedTopic.includes('tutorial')) {
            if (template.id === 'tutorial' || template.id === 'listify') score += 5
        }

        if (normalizedAudience.includes('business') || normalizedAudience.includes('executive')) {
            if (template.id === 'nexus' || template.id === 'scholar') score += 4
        }

        if (normalizedAudience.includes('creative') || normalizedAudience.includes('artist')) {
            if (template.id === 'canvas' || template.id === 'horizon') score += 4
        }

        scores.set(template.id, score)
    })

    // Sort by score descending
    return templates
        .sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))
        .map(t => t.id)
}
