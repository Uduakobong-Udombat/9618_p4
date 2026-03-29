'use client'
import { useState } from 'react'
import { TopicCfg } from '@/lib/topicConfig'
import ConceptExplainer from '@/components/ConceptExplainer'
import WorkedExample from '@/components/WorkedExample'
import GuidedPractice from '@/components/GuidedPractice'
import QuestionPractice from '@/components/QuestionPractice'

type Phase = 'concept' | 'worked' | 'guided' | 'questions'

const phases: { id: Phase; label: string; icon: string }[] = [
  { id: 'concept', label: 'Learn', icon: '📖' },
  { id: 'worked', label: 'Worked Example', icon: '✏️' },
  { id: 'guided', label: 'Guided Practice', icon: '🧭' },
  { id: 'questions', label: 'Past Papers', icon: '📝' },
]

export default function TopicClient({
  topic,
  cfg,
  questions,
}: {
  topic: string
  cfg: TopicCfg | undefined
  questions: any[]
}) {
  const [phase, setPhase] = useState<Phase>('concept')
  const [unlockedPhases, setUnlockedPhases] = useState<Set<Phase>>(new Set(['concept']))

  const unlock = (p: Phase) => {
    setUnlockedPhases(prev => new Set([...prev, p]))
    setPhase(p)
  }

  if (!cfg) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg font-medium">Topic configuration coming soon</p>
        <p className="text-sm mt-2">Questions are still available below</p>
        <div className="mt-8">
          <QuestionPractice topic={topic} questions={questions} />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <a href="/" className="text-cambridge-600 hover:text-cambridge-800 text-sm">← All Topics</a>
        <span className="text-gray-400">/</span>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{topic}</h1>
      </div>

      {/* Phase tabs */}
      <div className="flex overflow-x-auto gap-1 pb-1 border-b border-gray-200">
        {phases.map(p => {
          const isUnlocked = unlockedPhases.has(p.id)
          const isActive = phase === p.id
          return (
            <button
              key={p.id}
              onClick={() => isUnlocked && setPhase(p.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-sm font-medium whitespace-nowrap transition-colors
                ${isActive ? 'bg-cambridge-600 text-white' : isUnlocked ? 'text-gray-600 hover:text-cambridge-700 hover:bg-cambridge-50' : 'text-gray-300 cursor-not-allowed'}`}
            >
              <span>{p.icon}</span>
              <span>{p.label}</span>
              {!isUnlocked && <span className="text-xs">🔒</span>}
            </button>
          )
        })}
      </div>

      {/* Phase content */}
      <div className="min-h-96">
        {phase === 'concept' && (
          <ConceptExplainer
            topic={topic}
            cfg={cfg}
            onComplete={() => unlock('worked')}
          />
        )}
        {phase === 'worked' && (
          <WorkedExample
            topic={topic}
            cfg={cfg}
            onComplete={() => unlock('guided')}
          />
        )}
        {phase === 'guided' && (
          <GuidedPractice
            topic={topic}
            cfg={cfg}
            onComplete={() => unlock('questions')}
          />
        )}
        {phase === 'questions' && (
          <QuestionPractice
            topic={topic}
            questions={questions}
          />
        )}
      </div>
    </div>
  )
}
