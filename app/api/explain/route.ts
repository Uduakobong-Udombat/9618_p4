import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import pdfData from '@/lib/pdfData.json'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { pdfKey, questionNo, questionHeading, topic } = await req.json()

  const qpKey = `${pdfKey}_qp`
  const qpText = (pdfData as Record<string, string>)[qpKey] || ''

  if (!qpText) {
    return NextResponse.json({ questionText: questionHeading, parts: [] })
  }

  // Ask Claude to extract the specific question
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2000,
    system: 'You extract specific questions from Cambridge A-Level Computer Science exam papers. Return only the question content, cleanly formatted, with sub-parts labeled (a), (b)(i), etc. Include mark allocations in [brackets].',
    messages: [{
      role: 'user',
      content: `From this exam paper text, extract Question ${questionNo} completely (all sub-parts).
      
Paper text (first 15000 chars):
${qpText.slice(0, 15000)}

Return just the question text, well formatted, preserving all sub-parts and mark allocations.`
    }]
  })

  const questionText = response.content[0].type === 'text' ? response.content[0].text : questionHeading

  return NextResponse.json({ questionText })
}
