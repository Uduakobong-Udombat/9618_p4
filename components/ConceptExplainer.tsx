'use client'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { TopicCfg } from '@/lib/topicConfig'

export default function ConceptExplainer({
  topic,
  cfg,
  onComplete,
}: {
  topic: string
  cfg: TopicCfg
  onComplete: () => void
}) {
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

    const systemPrompt = `You are a Cambridge A-Level Computer Science tutor. The student is learning about "${topic}" for the 9618 Paper 4 practical exam (Python).
Keep answers concise, exam-focused, and use Python code examples. Reference Cambridge exam conventions.
Concept being taught:
${cfg.explanation}`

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
      {/* Concept card */}
      <div className="card p-6">
        <div className="prose prose-sm max-w-none prose-headings:text-cambridge-800 prose-code:text-cambridge-700">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{cfg.explanation}</ReactMarkdown>
        </div>
      </div>

      {/* Q&A chat */}
      <div className="card p-4">
        <h3 className="font-semibold text-gray-700 mb-3 text-sm">💬 Ask a question about this topic</h3>
        
        {chatMessages.length > 0 && (
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {chatMessages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-xl px-3 py-2 text-sm max-w-[85%] ${
                  m.role === 'user' ? 'bg-cambridge-600 text-white' : 'bg-gray-100 text-gray-800'
                }`}>
                  {m.role === 'assistant' ? (
                    <div className="prose prose-sm max-w-none prose-p:my-1 prose-code:text-cambridge-700">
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
            placeholder="e.g. What's the difference between base case and recursive case?"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cambridge-400"
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()} className="btn-primary text-sm px-4">
            {loading ? '...' : 'Ask'}
          </button>
        </div>
      </div>

      {/* Ready button */}
      <div className="flex justify-end">
        {!confirmed ? (
          <button
            onClick={() => { setConfirmed(true); onComplete() }}
            className="btn-primary"
          >
            I understand this topic → See Worked Example
          </button>
        ) : (
          <span className="text-green-600 font-medium text-sm">✓ Unlocked Worked Example</span>
        )}
      </div>
    </div>
  )
}
