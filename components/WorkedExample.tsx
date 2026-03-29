'use client'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { TopicCfg } from '@/lib/topicConfig'

export default function WorkedExample({
  topic,
  cfg,
  onComplete,
}: {
  topic: string
  cfg: TopicCfg
  onComplete: () => void
}) {
  const [showAnnotations, setShowAnnotations] = useState(false)
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input }
    const newMessages = [...chatMessages, userMsg]
    setChatMessages(newMessages)
    setInput('')
    setLoading(true)

    const systemPrompt = `You are a Cambridge A-Level CS tutor explaining a worked example for "${topic}" (9618 P4, Python).
The worked example:
${cfg.workedExampleSetup}

The solution code:
${cfg.workedExampleCode}

Answer questions about this specific example. Be concise and exam-focused.`

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages, systemPrompt }),
    })

    const reader = res.body!.getReader()
    const decoder = new TextDecoder()
    let reply = ''
    setChatMessages(prev => [...prev, { role: 'assistant', content: '' }])

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      reply += decoder.decode(value)
      setChatMessages(prev => {
        const updated = [...prev]
        updated[updated.length - 1] = { role: 'assistant', content: reply }
        return updated
      })
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* Question setup */}
      <div className="card p-5 border-l-4 border-cambridge-500">
        <div className="flex items-center gap-2 mb-3">
          <span className="badge bg-cambridge-100 text-cambridge-700">Worked Example</span>
          <span className="text-xs text-gray-400">Read carefully, then study the solution</span>
        </div>
        <div className="prose prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{cfg.workedExampleSetup}</ReactMarkdown>
        </div>
      </div>

      {/* Solution code */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
          <span className="text-gray-300 text-sm font-mono">solution.py</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAnnotations(!showAnnotations)}
              className={`text-xs px-2 py-1 rounded transition-colors ${showAnnotations ? 'bg-yellow-500 text-gray-900' : 'bg-gray-600 text-gray-300 hover:bg-gray-500'}`}
            >
              {showAnnotations ? '💡 Annotations ON' : '💡 Show annotations'}
            </button>
          </div>
        </div>
        <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto text-sm leading-relaxed m-0 rounded-none">
          <code>{cfg.workedExampleCode}</code>
        </pre>
      </div>

      {/* Annotations */}
      {showAnnotations && (
        <div className="card p-4 bg-yellow-50 border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-3 text-sm">📝 Mark scheme annotations</h4>
          <ul className="space-y-2">
            {cfg.guidedSteps.map((step, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-yellow-600 font-bold shrink-0">{i + 1}.</span>
                <div>
                  <span className="font-medium text-gray-800">{step.prompt}</span>
                  <span className="text-gray-500 ml-2">→ <code className="text-cambridge-700 text-xs">{step.solution.split('\n')[0]}</code></span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Q&A */}
      <div className="card p-4">
        <h3 className="font-semibold text-gray-700 mb-3 text-sm">💬 Questions about this example?</h3>
        {chatMessages.length > 0 && (
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {chatMessages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-xl px-3 py-2 text-sm max-w-[85%] ${m.role === 'user' ? 'bg-cambridge-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                  {m.role === 'assistant' ? (
                    <div className="prose prose-sm max-w-none prose-p:my-1">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content || '...'}</ReactMarkdown>
                    </div>
                  ) : m.content}
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="e.g. Why do we use // instead of / for mid?"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cambridge-400"
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()} className="btn-primary text-sm px-4">
            {loading ? '...' : 'Ask'}
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        {!confirmed ? (
          <button onClick={() => { setConfirmed(true); onComplete() }} className="btn-primary">
            I've studied this → Try Guided Practice
          </button>
        ) : (
          <span className="text-green-600 font-medium text-sm">✓ Unlocked Guided Practice</span>
        )}
      </div>
    </div>
  )
}
