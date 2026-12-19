import { useState } from 'react'
import { changeToText, type Change, type ChangeType } from '../utils/compare'

interface Props {
  changes: Change[]
  onIgnore: (path: string) => void
}

const types: ChangeType[] = ['added', 'removed', 'modified']

function preview(value: unknown) {
  const text = JSON.stringify(value)
  return text.length > 80 ? `${text.slice(0, 80)}…` : text
}

export function ChangesList({ changes, onIgnore }: Props) {
  const [filter, setFilter] = useState<ChangeType | 'all'>('all')
  const [copied, setCopied] = useState(false)

  const visible = filter === 'all' ? changes : changes.filter((c) => c.type === filter)
  const countOf = (type: ChangeType) => changes.filter((c) => c.type === type).length

  async function copyChanges() {
    await navigator.clipboard.writeText(visible.map(changeToText).join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  if (changes.length === 0) {
    return <p className="identical">Both JSONs are identical 🎉</p>
  }

  return (
    <section className="changes">
      <header className="changes-header">
        <button className={filter === 'all' ? 'tab active' : 'tab'} onClick={() => setFilter('all')}>
          All {changes.length}
        </button>
        {types.map((type) => (
          <button
            key={type}
            className={filter === type ? `tab active ${type}` : `tab ${type}`}
            onClick={() => setFilter(type)}
          >
            {type} {countOf(type)}
          </button>
        ))}
        <button className="copy" onClick={copyChanges}>
          {copied ? 'Copied!' : 'Copy differences'}
        </button>
      </header>

      <ul>
        {visible.map((change) => (
          <li key={`${change.type}-${change.path}`} className={change.type}>
            <span className="type">{change.type}</span>
            <code className="path">{change.path}</code>
            <span className="values">
              {change.type === 'added' && preview(change.after)}
              {change.type === 'removed' && preview(change.before)}
              {change.type === 'modified' && (
                <>
                  <del>{preview(change.before)}</del> → <ins>{preview(change.after)}</ins>
                </>
              )}
            </span>
            {!change.path.endsWith(']') && (
              <button className="link" onClick={() => onIgnore(change.path)}>
                ignore
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
