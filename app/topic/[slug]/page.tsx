import { topicConfig } from '@/lib/topicConfig'
import questionData from '@/lib/questionData.json'
import TopicClient from './TopicClient'
import { notFound } from 'next/navigation'

function slugToTopic(slug: string): string {
  // Reverse the slug encoding from our topicSlug function
  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/_/g, '/')
}

function topicSlug(t: string): string {
  return t.toLowerCase()
    .replace(/ /g, '-')
    .replace(/\//g, '_')
    .replace(/[^a-z0-9\-_]/g, '')
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { topics, questions } = questionData as any
  
  // Find the topic by matching slug
  const allTopics: string[] = topics.map((t: any) => t.topic)
  const topic = allTopics.find(t => topicSlug(t) === slug)
  
  if (!topic) return notFound()

  const cfg = topicConfig[topic]
  const topicEntry = topics.find((t: any) => t.topic === topic)
  const questionRefs: string[] = topicEntry?.questionRefs ?? []
  
  const topicQuestions = questionRefs
    .map((ref: string) => questions[ref])
    .filter(Boolean)
    .sort((a: any, b: any) => a.year - b.year || a.session.localeCompare(b.session) || a.paper - b.paper)

  return (
    <TopicClient
      topic={topic}
      cfg={cfg}
      questions={topicQuestions}
    />
  )
}

export function generateStaticParams() {
  const { topics } = questionData as any
  return topics.map((t: any) => ({
    slug: t.topic.toLowerCase()
      .replace(/ /g, '-')
      .replace(/\//g, '_')
      .replace(/[^a-z0-9\-_]/g, '')
  }))
}
