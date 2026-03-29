'use client'
import { useState, useCallback } from 'react'
import { TopicCfg } from '@/lib/topicConfig'

type StepStatus = 'pending' | 'answering' | 'hinted' | 'revealed' | 'correct'

export default function GuidedPractice({
  topic,
  cfg,
  onComplete,
}: {
  topic: string
  cfg: TopicCfg
  onComplete: () => void
}) {
  const [mode, setMode] = useState<'step' | 'construct'>('step')
  const [currentStep, setCurrentStep] = useState(0)
  const [stepStatuses, setStepStatuses] = useState<StepStatus[]>(
    cfg.guidedSteps.map(() => 'pending')
  )
  const [answers, setAnswers] = useState<string[]>(cfg.guidedSteps.map(() => ''))
  const [feedback, setFeedback] = useState<string[]>(cfg.guidedSteps.map(() => ''))
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [started, setStarted] = useState(false)

  const step = cfg.guidedSteps[currentStep]
  const currentStatus = stepStatuses[currentStep]
  const allDone = done || stepStatuses.every(s => s === 'correct' || s === 'revealed')

  const startPractice = () => {
    setStarted(true)
    setStepStatuses(prev => {
      const next = [...prev]
      next[0] = 'answering'
      return next
    })
  }

  // Always use functional setState to avoid stale closure issues
  const setStatus = useCallback((idx: number, status: StepStatus) => {
    setStepStatuses(prev => {
      const next = [...prev]
      next[idx] = status
      return next
    })
  }, [])

  const showHint = () => setStatus(currentStep, 'hinted')

  // FIX: use functional setState so the revealed state is never stale
  const revealSolution = () => {
    setStepStatuses(prev => {
      const next = [...prev]
      next[currentStep] = 'revealed'
      return next
    })
  }

  // FIX: batch both setCurrentStep and setStepStatuses updates atomically
  const nextStep = useCallback(() => {
    const nextIdx = currentStep + 1
    if (nextIdx < cfg.guidedSteps.length) {
      setStepStatuses(prev => {
        const next = [...prev]
        if (next[nextIdx] === 'pending') next[nextIdx] = 'answering'
        return next
      })
      setCurrentStep(nextIdx)
    } else {
      setDone(true)
    }
  }, [currentStep, cfg.guidedSteps.length])

  const jumpToStep = (idx: number) => {
    if (stepStatuses[idx] !== 'pending') {
      setCurrentStep(idx)
    }
  }

  const checkAnswer = async (idx: number) => {
    if (loading) return
    setLoading(true)

    const systemPrompt = `You are a Cambridge A-Level CS Python code checker.
The student is answering one step of a guided coding exercise.
Respond ONLY with valid JSON: {"correct": true/false, "feedback": "<one sentence>"}
Be lenient on exact syntax — accept equivalent valid Python. Check logic, not style.`

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt,
          messages: [{
            role: 'user',
            content: `Topic: ${topic}
Step question: "${cfg.guidedSteps[idx].prompt}"
Expected solution: ${cfg.guidedSteps[idx].solution}
Student answer: ${answers[idx]}
Is the student's answer correct or equivalent? Reply only with JSON.`
          }]
        })
      })

      let raw = ''
      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done: d, value } = await reader.read()
        if (d) break
        raw += decoder.decode(value)
      }

      const clean = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
      const parsed = JSON.parse(clean)

      if (parsed.correct) {
        setStatus(idx, 'correct')
        setFeedback(prev => { const n = [...prev]; n[idx] = '✓ ' + (parsed.feedback || 'Correct!'); return n })
      } else {
        setFeedback(prev => { const n = [...prev]; n[idx] = '✗ ' + (parsed.feedback || 'Not quite — try again or use a hint.'); return n })
      }
    } catch {
      setFeedback(prev => { const n = [...prev]; n[idx] = '⚠ Could not check — try again.'; return n })
    }
    setLoading(false)
  }

  const updateAnswer = (idx: number, val: string) => {
    setAnswers(prev => { const n = [...prev]; n[idx] = val; return n })
  }

  return (
    <div className="space-y-5">
      {/* Mode switcher */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode('step')}
          className={`text-sm px-3 py-2 rounded-lg font-medium transition-colors ${
            mode === 'step'
              ? 'bg-cambridge-600 text-white'
              : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          🧭 Step-by-step
        </button>
        <button
          onClick={() => setMode('construct')}
          className={`text-sm px-3 py-2 rounded-lg font-medium transition-colors ${
            mode === 'construct'
              ? 'bg-cambridge-600 text-white'
              : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          🔧 By construct
        </button>
      </div>

      {/* STEP MODE */}
      {mode === 'step' && (
        <div className="space-y-4">
          {!started ? (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
              <p className="text-gray-600 mb-4">
                Practice this topic step by step — answer each mini-question, get hints if stuck, or reveal the solution.
              </p>
              <button
                onClick={startPractice}
                className="bg-cambridge-600 hover:bg-cambridge-700 text-white font-semibold py-2 px-5 rounded-lg transition-colors"
              >
                Start Practice
              </button>
            </div>
          ) : (
            <>
              {/* Progress dots */}
              <div className="flex items-center gap-2 flex-wrap">
                {cfg.guidedSteps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => jumpToStep(i)}
                    title={`Step ${i + 1}`}
                    className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                      stepStatuses[i] === 'correct'
                        ? 'bg-green-500 text-white'
                        : stepStatuses[i] === 'revealed'
                        ? 'bg-orange-400 text-white'
                        : i === currentStep
                        ? 'bg-cambridge-600 text-white ring-2 ring-cambridge-300'
                        : stepStatuses[i] !== 'pending'
                        ? 'bg-gray-300 text-gray-700 cursor-pointer hover:bg-gray-400'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {stepStatuses[i] === 'correct' ? '✓' : i + 1}
                  </button>
                ))}
                <span className="text-sm text-gray-500 ml-1">
                  {stepStatuses.filter(s => s === 'correct').length}/{cfg.guidedSteps.length} correct
                </span>
              </div>

              {/* Current step card */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <div className="flex items-start gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                    currentStatus === 'correct'  ? 'bg-green-100 text-green-700' :
                    currentStatus === 'revealed' ? 'bg-orange-100 text-orange-700' :
                    'bg-cambridge-100 text-cambridge-700'
                  }`}>
                    {currentStep + 1}
                  </span>

                  <div className="flex-1 space-y-3 min-w-0">
                    <p className="font-semibold text-gray-900">{step.prompt}</p>

                    {step.construct && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">
                        Construct: {step.construct}
                      </span>
                    )}

                    {/* ANSWERING / HINTED */}
                    {(currentStatus === 'answering' || currentStatus === 'hinted') && (
                      <>
                        <textarea
                          value={answers[currentStep]}
                          onChange={e => updateAnswer(currentStep, e.target.value)}
                          onKeyDown={e => {
                            if (e.key === 'Tab') {
                              e.preventDefault()
                              const t = e.target as HTMLTextAreaElement
                              const s = t.selectionStart
                              const val = answers[currentStep]
                              updateAnswer(currentStep, val.slice(0, s) + '    ' + val.slice(t.selectionEnd))
                              setTimeout(() => { t.selectionStart = t.selectionEnd = s + 4 }, 0)
                            }
                          }}
                          placeholder="Type your Python code here..."
                          rows={3}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cambridge-400 resize-none"
                        />

                        {feedback[currentStep] && (
                          <p className={`text-sm font-medium ${
                            feedback[currentStep].startsWith('✓') ? 'text-green-600' : 'text-red-500'
                          }`}>
                            {feedback[currentStep]}
                          </p>
                        )}

                        {currentStatus === 'hinted' && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                            💡 <span className="font-medium">Hint:</span> {step.hint}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => checkAnswer(currentStep)}
                            disabled={loading || !answers[currentStep].trim()}
                            className="bg-cambridge-600 hover:bg-cambridge-700 text-white text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {loading ? 'Checking...' : 'Check Answer'}
                          </button>
                          {currentStatus !== 'hinted' && (
                            <button
                              onClick={showHint}
                              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors"
                            >
                              💡 Show Hint
                            </button>
                          )}
                          <button
                            onClick={revealSolution}
                            className="bg-white hover:bg-orange-50 text-orange-600 border border-orange-300 text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors"
                          >
                            Show Solution
                          </button>
                        </div>
                      </>
                    )}

                    {/* REVEALED — solution is always shown directly from cfg data, no API needed */}
                    {currentStatus === 'revealed' && (
                      <div className="space-y-3">
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                          <p className="font-semibold text-orange-700 text-sm mb-2">📋 Model solution:</p>
                          <pre className="font-mono text-sm text-gray-900 whitespace-pre-wrap break-words bg-white rounded border border-orange-100 p-3 overflow-x-auto">
                            {step.solution}
                          </pre>
                        </div>
                        <p className="text-xs text-gray-500">Study the solution, then continue to the next step.</p>
                        <button
                          onClick={nextStep}
                          className="bg-cambridge-600 hover:bg-cambridge-700 text-white text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors"
                        >
                          {currentStep < cfg.guidedSteps.length - 1 ? 'Next Step →' : 'Finish Practice ✓'}
                        </button>
                      </div>
                    )}

                    {/* CORRECT */}
                    {currentStatus === 'correct' && (
                      <div className="space-y-3">
                        <p className="text-green-600 font-medium text-sm">{feedback[currentStep]}</p>
                        <button
                          onClick={nextStep}
                          className="bg-cambridge-600 hover:bg-cambridge-700 text-white text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors"
                        >
                          {currentStep < cfg.guidedSteps.length - 1 ? 'Next Step →' : 'Finish Practice ✓'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* CONSTRUCT MODE */}
      {mode === 'construct' && (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Study the key Python constructs for this topic — you will need to use these in exam questions.
          </p>
          {cfg.constructHints.map((ch, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">
                  {ch.construct}
                </span>
                <span className="text-sm text-gray-600">{ch.description}</span>
              </div>
              <pre className="bg-gray-900 text-gray-100 rounded-lg p-3 text-sm overflow-x-auto leading-relaxed">
                <code>{ch.skeleton}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* COMPLETION */}
      {allDone && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-3">
          <p className="text-green-700 font-semibold">
            🎉 Practice complete! {stepStatuses.filter(s => s === 'correct').length}/{cfg.guidedSteps.length} steps correct.
          </p>
          {!confirmed ? (
            <button
              onClick={() => { setConfirmed(true); onComplete() }}
              className="bg-cambridge-600 hover:bg-cambridge-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Unlock Past Paper Questions →
            </button>
          ) : (
            <span className="text-green-600 text-sm font-medium">✓ Past Paper Questions unlocked — click the tab above</span>
          )}
        </div>
      )}
    </div>
  )
}
