export function extractContentText(content: unknown): string {
  if (!content) return ""

  if (typeof content === "string") {
    return normalizeWhitespace(stripHtml(content))
  }

  if (Array.isArray(content)) {
    return normalizeWhitespace(content.map(extractContentText).join(" "))
  }

  if (typeof content !== "object") {
    return ""
  }

  const node = content as Record<string, unknown>
  const parts: string[] = []

  if (typeof node.text === "string") parts.push(node.text)
  if (typeof node.alt === "string") parts.push(node.alt)

  if (Array.isArray(node.content)) {
    parts.push(node.content.map(extractContentText).join(" "))
  }

  return normalizeWhitespace(parts.join(" "))
}

export function countContentWords(content: unknown): number {
  const text = extractContentText(content)
  return text ? text.split(/\s+/).filter(Boolean).length : 0
}

export function extractContentExcerpt(content: unknown, maxLength: number = 160): string {
  const text = extractContentText(content)
  if (!text) return ""
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trim()}...`
}

export function getContentCharacterCount(content: unknown): number {
  return extractContentText(content).length
}

function stripHtml(text: string): string {
  return text.replace(/<[^>]*>/g, " ")
}

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim()
}
