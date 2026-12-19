import Editor from '@monaco-editor/react'

interface Props {
  title: string
  value: string
  error: string | null
  onChange: (value: string) => void
}

export function JsonPanel({ title, value, error, onChange }: Props) {
  return (
    <section className="panel">
      <header className="panel-header">
        <span>{title}</span>
        {error ? <span className="badge invalid">Invalid</span> : <span className="badge valid">Valid</span>}
      </header>

      <div className="editor">
        <Editor
          language="json"
          theme="vs-dark"
          value={value}
          onChange={(text) => onChange(text ?? '')}
          options={{ minimap: { enabled: false }, fontSize: 13, tabSize: 2, scrollBeyondLastLine: false }}
        />
      </div>

      {error && <p className="error">{error}</p>}
    </section>
  )
}
