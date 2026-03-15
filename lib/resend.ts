import { Resend } from 'resend'

let _resend: Resend | null = null

export function getResendClient(): Resend {
    if (!_resend) {
        const apiKey = process.env.RESEND_API_KEY
        if (!apiKey) {
            throw new Error('Missing RESEND_API_KEY environment variable')
        }
        _resend = new Resend(apiKey)
    }
    return _resend
}

// Backward-compatible named export — lazy-initialized via Proxy
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const resend: Resend = new Proxy({} as any, {
    get(_, prop) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (getResendClient() as any)[prop]
    }
})
