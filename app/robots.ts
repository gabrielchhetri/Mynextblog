import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/dashboard/',
                    '/api/',
                    '/auth/',
                    '/admin/',
                    '/settings/',
                    // /_next/ REMOVED - Google needs this for rendering
                ],
            },
        ],
        sitemap: 'https://mynextblog.com/sitemap.xml',
    }
}
