import { useMemo, useState } from 'react'
import { DiffEditor } from '@monaco-editor/react'
import { JsonPanel } from './components/JsonPanel'
import { IgnoreList } from './components/IgnoreList'
import { ChangesList } from './components/ChangesList'
import { useStoredState } from './hooks/useStoredState'
import { compareJson } from './utils/compare'
import { formatJson, normalize, parseJson } from './utils/json'
import { sampleLeft, sampleRight } from './utils/sample'

type View = 'edit' | 'diff'

export default function App() {
  const [left, setLeft] = useStoredState('json-sentinel:left', sampleLeft)
  const [right, setRight] = useStoredState('json-sentinel:right', sampleRight)
  const [ignored, setIgnored] = useStoredState<string[]>('json-sentinel:ignored', [])
  const [view, setView] = useState<View>('edit')

  const leftResult = useMemo(() => parseJson(left), [left])
  const rightResult = useMemo(() => parseJson(right), [right])
  const bothValid = leftResult.ok && rightResult.ok

  const changes = useMemo(() => {
    if (!leftResult.ok || !rightResult.ok) return []
    return compareJson(leftResult.value, rightResult.value, ignored)
  }, [leftResult, rightResult, ignored])

  const diffText = useMemo(() => {
    if (!leftResult.ok || !rightResult.ok) return { original: '', modified: '' }
    return {
      original: JSON.stringify(normalize(leftResult.value, ignored), null, 2),
      modified: JSON.stringify(normalize(rightResult.value, ignored), null, 2),
    }
  }, [leftResult, rightResult, ignored])

  function formatBoth() {
    setLeft(formatJson(left))
    setRight(formatJson(right))
  }

  function swap() {
    setLeft(right)
    setRight(left)
  }

  function clearAll() {
    setLeft('')
    setRight('')
    setView('edit')
  }

  function loadSample() {
    setLeft(sampleLeft)
    setRight(sampleRight)
  }

  function ignorePath(path: string) {
    if (!ignored.includes(path)) setIgnored([...ignored, path])
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>JSON Sentinel</h1>

        <div className="toggle">
          <button className={view === 'edit' ? 'active' : ''} onClick={() => setView('edit')}>
            Edit
          </button>
          <button className={view === 'diff' ? 'active' : ''} onClick={() => setView('diff')} disabled={!bothValid}>
            Side by side
          </button>
        </div>

        <div className="actions">
          <button onClick={formatBoth}>Format</button>
          <button onClick={swap}>Swap</button>
          <button onClick={loadSample}>Sample</button>
          <button onClick={clearAll}>Clear</button>
        </div>
      </header>

      <IgnoreList keys={ignored} onChange={setIgnored} />

      <main className="workspace">
        {view === 'edit' || !bothValid ? (
          <div className="panels">
            <JsonPanel title="Original" value={left} onChange={setLeft} error={leftResult.ok ? null : leftResult.error} />
            <JsonPanel title="Changed" value={right} onChange={setRight} error={rightResult.ok ? null : rightResult.error} />
          </div>
        ) : (
          <div className="diff">
            <DiffEditor
              language="json"
              theme="vs-dark"
              original={diffText.original}
              modified={diffText.modified}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, renderSideBySide: true }}
            />
          </div>
        )}
      </main>

      <footer className="results">
        {bothValid ? (
          <ChangesList changes={changes} onIgnore={ignorePath} />
        ) : (
          <p className="hint">Fix the JSON on both sides to see the differences.</p>
        )}
      </footer>
    </div>
  )
}
