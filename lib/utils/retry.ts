/**
 * Shared retry helper with exponential back-off.
 * Used by Anthropic, Gemini, and OpenAI AI providers.
 */
export async function withRetry<T>(
    fn: () => Promise<T>,
    retries = 2,
    delayMs = 1000
): Promise<T> {
    let lastError: unknown
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            return await fn()
        } catch (err: unknown) {
            lastError = err
            const isRetryable = err instanceof Error && (
                err.message.includes('529') || err.message.includes('503') ||
                err.message.includes('429') || err.message.includes('rate_limit') ||
                err.message.includes('overloaded') || err.message.includes('RESOURCE_EXHAUSTED')
            )
            if (!isRetryable || attempt === retries) break
            await new Promise(resolve => setTimeout(resolve, delayMs * Math.pow(2, attempt)))
        }
    }
    throw lastError
}
