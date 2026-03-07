import Script from "next/script"

export function JsonLd({ data }: { data: object }) {
    const id = `json-ld-${Math.random().toString(36).slice(2, 9)}`
    return (
        <Script
            id={id}
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    )
}
