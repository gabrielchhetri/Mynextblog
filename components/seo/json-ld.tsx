export function JsonLd({ data, id = "json-ld" }: { data: object; id?: string }) {
    return (
        <script
            id={id}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    )
}
