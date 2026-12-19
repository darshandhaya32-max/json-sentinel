import { useState, type FormEvent } from 'react'

interface Props {
  keys: string[]
  onChange: (keys: string[]) => void
}

export function IgnoreList({ keys, onChange }: Props) {
  const [draft, setDraft] = useState('')

  function addKey(event: FormEvent) {
    event.preventDefault()
    const key = draft.trim()
    if (key && !keys.includes(key)) {
      onChange([...keys, key])
    }
    setDraft('')
  }

  return (
    <form className="ignore" onSubmit={addKey}>
      <label htmlFor="ignore-input">Ignore</label>
      {keys.map((key) => (
        <button
          type="button"
          key={key}
          className="chip"
          title="Remove"
          onClick={() => onChange(keys.filter((k) => k !== key))}
        >
          {key} ✕
        </button>
      ))}
      <input
        id="ignore-input"
        value={draft}
        placeholder="key or path, e.g. updatedAt or customer.phone"
        onChange={(e) => setDraft(e.target.value)}
      />
    </form>
  )
}
