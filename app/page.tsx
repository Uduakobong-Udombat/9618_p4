'use client'
import { topicConfig } from '@/lib/topicConfig'
import questionData from '@/lib/questionData.json'

const { topics } = questionData as any

const categoryGroups: Record<string, string[]> = {
  'Algorithms': ['Recursion', 'Searching - binary search', 'Searching - linear/general', 'Sorting - bubble sort', 'Sorting - insertion sort', 'Sorting - custom/alphabetical'],
  'Data Structures': ['Stack', 'Queue - linear', 'Queue - circular', 'Queue - priority/jobs', 'Linked list', 'Binary tree', 'Hash table', '2D arrays', 'Records', 'Array processing'],
  'OOP & Programs': ['OOP / classes', 'File handling', 'Exception handling', 'String processing', 'Data validation', 'Random numbers', 'Simulation / modelling'],
}

const topicSlug = (t: string) => encodeURIComponent(t.toLowerCase().replace(/ /g, '-').replace(/\//g, '_').replace(/[^a-z0-9\-_]/g, ''))

const countForTopic = (t: string) => {
  const found = topics.find((x: any) => x.topic === t)
  return found?.count ?? 0
}

const categoryColors: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  'Algorithms':      { bg: 'bg-violet-50', text: 'text-violet-800', border: 'border-violet-200', badge: 'bg-violet-100 text-violet-700' },
  'Data Structures': { bg: 'bg-cambridge-50', text: 'text-cambridge-800', border: 'border-cambridge-200', badge: 'bg-cambridge-100 text-cambridge-700' },
  'OOP & Programs':  { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-700' },
}

export default function Home() {
  const allTopics = topics.map((t: any) => t.topic)

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center py-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          9618 Paper 4 Tutor
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-base sm:text-lg">
          Master every topic examined in Cambridge A-Level CS practical papers — with worked examples, guided coding, and AI-powered grading from real mark schemes.
        </p>
        <div className="flex items-center justify-center gap-6 mt-5 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cambridge-500 inline-block"></span>
            {topics.length} topics
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-500 inline-block"></span>
            78 past paper questions
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            2021 – 2025
          </span>
        </div>
      </div>

      {/* Topic Groups */}
      {Object.entries(categoryGroups).map(([cat, catTopics]) => {
        const colors = categoryColors[cat]
        return (
          <section key={cat}>
            <h2 className={`text-lg font-bold mb-3 ${colors.text}`}>{cat}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {catTopics.filter(t => allTopics.includes(t)).map(topic => {
                const count = countForTopic(topic)
                const cfg = topicConfig[topic]
                return (
                  <a
                    key={topic}
                    href={`/topic/${topicSlug(topic)}`}
                    className={`card p-4 flex items-start gap-3 hover:shadow-md transition-shadow border ${colors.border} ${colors.bg} group`}
                  >
                    <div className="text-2xl mt-0.5">{cfg?.icon ?? '📌'}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 group-hover:text-cambridge-700 transition-colors text-sm leading-snug">
                        {topic}
                      </div>
                      {cfg?.summary && (
                        <div className="text-xs text-gray-500 mt-0.5 line-clamp-2">{cfg.summary}</div>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`badge ${colors.badge}`}>{count} question{count !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                    <span className="text-gray-400 group-hover:text-cambridge-600 transition-colors self-center">→</span>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}

      {/* Uncategorised */}
      {(() => {
        const grouped = Object.values(categoryGroups).flat()
        const rest = allTopics.filter((t: string) => !grouped.includes(t))
        if (!rest.length) return null
        return (
          <section>
            <h2 className="text-lg font-bold mb-3 text-gray-700">Other Topics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {rest.map((topic: string) => {
                const count = countForTopic(topic)
                return (
                  <a key={topic} href={`/topic/${topicSlug(topic)}`}
                    className="card p-4 flex items-center justify-between hover:shadow-md transition-shadow group">
                    <span className="font-medium text-gray-800 group-hover:text-cambridge-700">{topic}</span>
                    <span className="badge bg-gray-100 text-gray-600">{count}q</span>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })()}
    </div>
  )
}
