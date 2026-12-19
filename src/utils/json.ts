export type ParseResult =
  | { ok: true; value: unknown }
  | { ok: false; error: string }

export function parseJson(text: string): ParseResult {
  if (!text.trim()) {
    return { ok: false, error: 'Nothing to compare yet' }
  }

  try {
    return { ok: true, value: JSON.parse(text) }
  } catch (error) {
    return { ok: false, error: (error as Error).message }
  }
}

export function formatJson(text: string): string {
  const result = parseJson(text)
  return result.ok ? JSON.stringify(result.value, null, 2) : text
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Sorting keys keeps the side-by-side view aligned even when the order differs.
export function normalize(value: unknown, ignored: string[], path = ''): unknown {
  if (Array.isArray(value)) {
    return value.map((item, i) => normalize(item, ignored, `${path}[${i}]`))
  }

  if (!isPlainObject(value)) {
    return value
  }

  const sorted: Record<string, unknown> = {}
  for (const key of Object.keys(value).sort()) {
    const childPath = path ? `${path}.${key}` : key
    if (!ignored.includes(key) && !ignored.includes(childPath)) {
      sorted[key] = normalize(value[key], ignored, childPath)
    }
  }
  return sorted
}
