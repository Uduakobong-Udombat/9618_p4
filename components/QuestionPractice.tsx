'use client'
import { useState } from 'react'
import CodeEditor from './CodeEditor'

interface Question {
  ref: string
  year: number
  session: string
  paper: number
  questionNo: number
  primaryTopic: string
  heading: string
  questionText: string   // pre-extracted from PDF — always correct
  totalMarks: number
  msReference: string
  msPages: string
  pdfKey: string
  needsSupport: boolean
  supportFiles: string
}

interface GradingResult {
  totalAwarded: number
  totalAvailable: number
  percentage: number
  breakdown: { criterion: string; awarded: number; feedback: string }[]
  overallFeedback: string
  suggestions: string[]
}

const PLACEHOLDER = '# Write your Python solution here\n\n'

export default function QuestionPractice({
  topic,
  questions,
}: {
  topic: string
  questions: Question[]
}) {
  const [selectedQ, setSelectedQ] = useState<Question | null>(null)
  const [code, setCode] = useState(PLACEHOLDER)
  const [grading, setGrading] = useState<GradingResult | null>(null)
  const [gradingLoading, setGradingLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [gradingError, setGradingError] = useState('')

  const selectQuestion = (q: Question) => {
    setSelectedQ(q)
    setGrading(null)
    setGradingError('')
    setSubmitted(false)
    setCode(PLACEHOLDER)
  }

  const submitForGrading = async () => {
    if (!selectedQ || gradingLoading) return
    const trimmed = code.trim()
    if (!trimmed || trimmed === PLACEHOLDER.trim()) return

    setGradingLoading(true)
    setSubmitted(true)
    setGradingError('')

    try {
      const res = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentCode: code,
          questionRef: selectedQ.ref,
          questionText: selectedQ.questionText || selectedQ.heading,
          pdfKey: selectedQ.pdfKey,
          msPages: selectedQ.msPages,
          totalMarks: selectedQ.totalMarks,
          topic,
        }),
      })
      const result = await res.json()
      if (result.error) {
        setGradingError('Grading failed — please try again.')
      } else {
        setGrading(result)
      }
    } catch {
      setGradingError('Network error — please try again.')
    }
    setGradingLoading(false)
  }

  const pct = grading?.percentage ?? 0
  const pctColor = pct >= 70 ? 'text-green-600' : pct >= 50 ? 'text-yellow-600' : 'text-red-600'
  const pctBg = pct >= 70 ? 'bg-green-50 border-green-200' : pct >= 50 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'

  // ── QUESTION LIST ──────────────────────────────────────────────────
  if (!selectedQ) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          <strong>{questions.length}</strong> past paper question{questions.length !== 1 ? 's' : ''} tagged with <strong>{topic}</strong>.
          Questions are shown chronologically — older papers first.
        </p>

        <div className="space-y-2">
          {questions.map((q, i) => (
            <button
              key={q.ref}
              onClick={() => selectQuestion(q)}
              className="w-full bg-white rounded-xl border border-gray-200 shadow-sm p-4 text-left hover:shadow-md hover:border-cambridge-300 transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900 group-hover:text-cambridge-700 transition-colors">
                      {q.ref}
                    </span>
                    {i === 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        Start here
                      </span>
                    )}
                    {q.needsSupport && q.supportFiles && q.supportFiles !== 'nan' && (
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700"
                        title={`Input file required: ${q.supportFiles}`}
                      >
                        📎 {q.supportFiles}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 leading-snug">{q.heading}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>Q{q.questionNo} · Paper {q.paper}</span>
                    <span>·</span>
                    <span className="font-medium text-gray-600">{q.totalMarks} marks</span>
                    <span>·</span>
                    <span>MS {q.msPages}</span>
                  </div>
                </div>
                <span className="text-gray-300 group-hover:text-cambridge-500 transition-colors text-xl shrink-0 self-center">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // ── QUESTION VIEW ──────────────────────────────────────────────────
  return (
    <div className="space-y-4">
      {/* Back */}
      <button
        onClick={() => setSelectedQ(null)}
        className="text-sm text-cambridge-600 hover:text-cambridge-800 flex items-center gap-1"
      >
        ← Back to question list
      </button>

      {/* Question card — text is pre-extracted from PDF, always matches the paper */}
      <div className="bg-white rounded-xl border-l-4 border-cambridge-500 border border-gray-200 shadow-sm p-4 space-y-3">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-gray-900 text-base">{selectedQ.ref}</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-cambridge-100 text-cambridge-700">
              {selectedQ.totalMarks} marks
            </span>
            {selectedQ.needsSupport && selectedQ.supportFiles && selectedQ.supportFiles !== 'nan' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                📎 Needs: {selectedQ.supportFiles}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-400 self-center">Mark Scheme {selectedQ.msPages}</span>
        </div>

        {/* Pre-extracted question text — use inline style to override global pre { bg-gray-900 } rule */}
        <div className="text-sm text-gray-800 leading-relaxed">
          {selectedQ.questionText ? (
            <pre
              style={{
                background: 'transparent',
                color: '#1f2937',
                padding: 0,
                margin: 0,
                fontFamily: 'inherit',
                fontSize: '0.875rem',
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                overflowX: 'auto',
              }}
            >
              {selectedQ.questionText}
            </pre>
          ) : (
            <p className="text-gray-600 italic">{selectedQ.heading}</p>
          )}
        </div>
      </div>

      {/* Code editor — shown while editing */}
      {!submitted && (
        <>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800">
              <span className="text-gray-300 text-sm font-mono">your_solution.py</span>
              <span className="text-xs text-gray-400 bg-gray-700 px-2 py-0.5 rounded">Python 3</span>
            </div>
            <CodeEditor value={code} onChange={setCode} />
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-gray-400">
              Write your complete Python solution above, then submit for AI grading against the mark scheme.
            </p>
            <button
              onClick={submitForGrading}
              disabled={gradingLoading || !code.trim() || code.trim() === PLACEHOLDER.trim()}
              className="shrink-0 bg-cambridge-600 hover:bg-cambridge-700 text-white font-semibold py-2 px-5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              Submit for Grading →
            </button>
          </div>
        </>
      )}

      {/* Grading loading state */}
      {gradingLoading && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <span className="typing-dot w-2.5 h-2.5 bg-cambridge-500 rounded-full inline-block"></span>
            <span className="typing-dot w-2.5 h-2.5 bg-cambridge-500 rounded-full inline-block"></span>
            <span className="typing-dot w-2.5 h-2.5 bg-cambridge-500 rounded-full inline-block"></span>
          </div>
          <p className="text-gray-600 text-sm">Grading your code against the official mark scheme…</p>
          <p className="text-gray-400 text-xs mt-1">This usually takes 10–20 seconds</p>
        </div>
      )}

      {/* Error */}
      {gradingError && !gradingLoading && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
          {gradingError}
          <button
            onClick={() => { setSubmitted(false); setGradingError('') }}
            className="ml-3 underline text-red-600 hover:text-red-800"
          >
            Try again
          </button>
        </div>
      )}

      {/* Grading results */}
      {grading && !gradingLoading && (
        <div className={`bg-white rounded-xl border shadow-sm p-5 space-y-4 ${pctBg}`}>

          {/* Score headline */}
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base">Grading Result</h3>
            <div className="text-right">
              <div className={`text-4xl font-bold ${pctColor}`}>{pct}%</div>
              <div className="text-sm text-gray-500">{grading.totalAwarded} / {grading.totalAvailable} marks</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${
                pct >= 70 ? 'bg-green-500' : pct >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Overall feedback */}
          <div className="bg-white rounded-lg p-3 border border-gray-200 text-sm text-gray-700 leading-relaxed">
            {grading.overallFeedback}
          </div>

          {/* Mark breakdown */}
          {grading.breakdown && grading.breakdown.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-gray-700">Mark breakdown:</h4>
              {grading.breakdown.map((item, i) => (
                <div
                  key={i}
                  className={`flex gap-3 p-3 rounded-lg text-sm ${
                    item.awarded ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'
                  }`}
                >
                  <span className={`font-bold text-base shrink-0 leading-tight ${item.awarded ? 'text-green-600' : 'text-red-500'}`}>
                    {item.awarded ? '✓' : '✗'}
                  </span>
                  <div className="space-y-0.5">
                    <p className="font-medium text-gray-800">{item.criterion}</p>
                    {item.feedback && (
                      <p className="text-gray-500 text-xs">{item.feedback}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Suggestions */}
          {grading.suggestions && grading.suggestions.length > 0 && (
            <div className="bg-white rounded-lg p-3 border border-gray-200 space-y-1.5">
              <h4 className="font-semibold text-sm text-gray-700">💡 How to improve:</h4>
              <ul className="space-y-1">
                {grading.suggestions.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="text-cambridge-500 shrink-0 font-medium">→</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Your submitted code */}
          <details className="group">
            <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 select-none">
              View your submitted code
            </summary>
            <pre className="mt-2 bg-gray-900 text-gray-100 rounded-lg p-3 text-xs overflow-x-auto whitespace-pre-wrap">
              {code}
            </pre>
          </details>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => { setSubmitted(false); setGrading(null) }}
              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              ✏️ Edit &amp; Resubmit
            </button>
            <button
              onClick={() => setSelectedQ(null)}
              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Try Another Question
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
