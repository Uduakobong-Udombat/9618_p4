'use client'
import { useEffect, useState } from 'react'

export default function CodeEditor({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  const [MonacoEditor, setMonacoEditor] = useState<any>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    if (window.innerWidth >= 768) {
      import('@monaco-editor/react').then(mod => {
        setMonacoEditor(() => mod.default)
      }).catch(() => {
        // Monaco failed to load, use textarea
      })
    }
  }, [])

  // Tab key support for textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const target = e.target as HTMLTextAreaElement
      const start = target.selectionStart
      const end = target.selectionEnd
      const newVal = value.substring(0, start) + '    ' + value.substring(end)
      onChange(newVal)
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 4
      }, 0)
    }
  }

  if (isMobile || !MonacoEditor) {
    return (
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        rows={18}
        className="w-full bg-gray-900 text-gray-100 font-mono text-sm p-4 focus:outline-none resize-none"
        style={{ minHeight: '300px' }}
        placeholder="# Write your Python solution here&#10;&#10;"
      />
    )
  }

  return (
    <MonacoEditor
      height="400px"
      language="python"
      value={value}
      onChange={(v: string | undefined) => onChange(v ?? '')}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        tabSize: 4,
        insertSpaces: true,
        lineNumbers: 'on',
        renderWhitespace: 'selection',
        padding: { top: 12, bottom: 12 },
      }}
    />
  )
}
