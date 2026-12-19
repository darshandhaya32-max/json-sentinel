import { isPlainObject } from './json'

export type ChangeType = 'added' | 'removed' | 'modified'

export interface Change {
  path: string
  type: ChangeType
  before?: unknown
  after?: unknown
}

function joinPath(parent: string, key: string) {
  return parent ? `${parent}.${key}` : key
}

export function compareJson(
  left: unknown,
  right: unknown,
  ignored: string[],
  path = '',
): Change[] {
  if (isPlainObject(left) && isPlainObject(right)) {
    const keys = new Set([...Object.keys(left), ...Object.keys(right)])
    const changes: Change[] = []

    for (const key of keys) {
      const childPath = joinPath(path, key)
      if (ignored.includes(key) || ignored.includes(childPath)) continue

      if (!(key in left)) {
        changes.push({ path: childPath, type: 'added', after: right[key] })
      } else if (!(key in right)) {
        changes.push({ path: childPath, type: 'removed', before: left[key] })
      } else {
        changes.push(...compareJson(left[key], right[key], ignored, childPath))
      }
    }
    return changes
  }

  if (Array.isArray(left) && Array.isArray(right)) {
    const changes: Change[] = []
    const length = Math.max(left.length, right.length)

    for (let i = 0; i < length; i++) {
      const childPath = `${path}[${i}]`
      if (i >= left.length) {
        changes.push({ path: childPath, type: 'added', after: right[i] })
      } else if (i >= right.length) {
        changes.push({ path: childPath, type: 'removed', before: left[i] })
      } else {
        changes.push(...compareJson(left[i], right[i], ignored, childPath))
      }
    }
    return changes
  }

  if (JSON.stringify(left) !== JSON.stringify(right)) {
    return [{ path: path || '(root)', type: 'modified', before: left, after: right }]
  }

  return []
}

export function changeToText(change: Change) {
  const show = (value: unknown) => JSON.stringify(value)

  if (change.type === 'added') return `+ ${change.path}: ${show(change.after)}`
  if (change.type === 'removed') return `- ${change.path}: ${show(change.before)}`
  return `~ ${change.path}: ${show(change.before)} -> ${show(change.after)}`
}
