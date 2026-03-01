export async function submitToIndexNow(urls: string[]) {
    const apiKey = process.env.INDEXNOW_API_KEY
    if (!apiKey) {
        console.warn('[IndexNow] API key not configured')
        return
    }

    const host = 'mynextblog.com'

    try {
        const response = await fetch('https://api.indexnow.org/IndexNow', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                host,
                key: apiKey,
                keyLocation: `https://${host}/${apiKey}.txt`,
                urlList: urls,
            }),
        })

        if (response.ok) {
            console.log(`[IndexNow] Successfully submitted ${urls.length} URLs`)
        } else {
            console.error('[IndexNow] Submission failed:', response.status)
        }
    } catch (error) {
        console.error('[IndexNow] Error:', error)
    }
}

export async function notifyUrlChange(url: string) {
    return submitToIndexNow([url])
}

export async function notifyMultipleUrls(urls: string[]) {
    const chunks = []
    for (let i = 0; i < urls.length; i += 10000) {
        chunks.push(urls.slice(i, i + 10000))
    }

    for (const chunk of chunks) {
        await submitToIndexNow(chunk)
    }
}
