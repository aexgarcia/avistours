type JsonLdNode = Record<string, unknown>

type JsonLdProps = {
    data: JsonLdNode | JsonLdNode[]
}

/**
 * Varios nodos se publican como un solo objeto con "@graph": algunos lectores
 * (por ejemplo, Clarity) esperan que el JSON-LD sea un objeto con "@context",
 * no un arreglo.
 */
function toJsonLdDocument(data: JsonLdProps["data"]): JsonLdNode {
    if (!Array.isArray(data)) {
        return data
    }

    return {
        "@context": "https://schema.org",
        "@graph": data.map((node) => {
            const { "@context": _context, ...rest } = node
            void _context
            return rest
        }),
    }
}

export default function JsonLd({ data }: JsonLdProps) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(toJsonLdDocument(data)).replace(/</g, "\\u003c"),
            }}
        />
    )
}
