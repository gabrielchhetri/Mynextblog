import { google } from 'googleapis'

export async function requestGoogleIndexing(url: string, type: 'URL_UPDATED' | 'URL_DELETED' = 'URL_UPDATED') {
    if (!process.env.GOOGLE_INDEXING_CREDENTIALS) {
        console.warn('[Google Indexing] Credentials not configured')
        return
    }

    try {
        const credentials = JSON.parse(process.env.GOOGLE_INDEXING_CREDENTIALS)

        const auth = new google.auth.GoogleAuth({
            credentials,
            scopes: ['https://www.googleapis.com/auth/indexing'],
        })

        const indexing = google.indexing({ version: 'v3', auth })

        const response = await indexing.urlNotifications.publish({
            requestBody: {
                url,
                type,
            },
        })

        console.log(`[Google Indexing] Submitted ${url}:`, response.data)
        return response.data
    } catch (error) {
        console.error('[Google Indexing] Error:', error)
    }
}
