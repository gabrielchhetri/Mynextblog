import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'replicate.delivery' },
            { protocol: 'https', hostname: 'pbxt.replicate.delivery' },
            { protocol: 'https', hostname: '*.supabase.co' },
        ],
        formats: ['image/avif', 'image/webp'],
    },
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=()',
                    },
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://*.supabase.co https://replicate.delivery https://pbxt.replicate.delivery; connect-src 'self' https://*.supabase.co https://api.anthropic.com https://api.replicate.com https://generativelanguage.googleapis.com https://api.resend.com https://api.dodopayments.com; frame-ancestors 'none';",
                    },
                ],
            },
        ]
    },
};

export default nextConfig;
