/**
 * Safely parse JSON from Claude's response
 * Handles markdown code blocks, extra text, and malformed JSON
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseClaudeJSON(text: string): any {
    // Remove markdown code blocks
    let cleaned = text
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .trim()

    // Try to find JSON object or array
    // Look for the first { or [ and last } or ]
    const firstBrace = cleaned.indexOf('{')
    const firstBracket = cleaned.indexOf('[')
    const lastBrace = cleaned.lastIndexOf('}')
    const lastBracket = cleaned.lastIndexOf(']')

    let start = -1
    let end = -1

    // Determine if we have an object or array
    if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
        // Object detected
        start = firstBrace
        end = lastBrace + 1
    } else if (firstBracket !== -1) {
        // Array detected
        start = firstBracket
        end = lastBracket + 1
    }

    if (start === -1 || end === -1) {
        throw new Error('No valid JSON found in response')
    }

    // Extract just the JSON portion
    cleaned = cleaned.substring(start, end)

    try {
        return JSON.parse(cleaned)
    } catch (error) {
        console.error('Failed to parse JSON:', cleaned)
        throw new Error('Invalid JSON in Claude response')
    }
}
