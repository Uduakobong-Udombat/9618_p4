import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import pdfData from '@/lib/pdfData.json'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { studentCode, questionRef, questionText, pdfKey, msPages, totalMarks, topic } = await req.json()

  // Get the mark scheme text
  const msKey = `${pdfKey}_ms`
  const msText = (pdfData as Record<string, string>)[msKey] || ''

  // Extract relevant pages from mark scheme based on msPages hint
  const msExcerpt = msText.length > 8000 ? msText.slice(0, 8000) : msText

  const systemPrompt = `You are an experienced Cambridge International A-Level Computer Science examiner for 9618 Paper 4.
Your job is to grade student Python code against the official mark scheme.

Be fair but precise. Award marks only for correct implementation. The student is writing Python.
Respond ONLY with valid JSON in this exact format:
{
  "totalAwarded": <integer>,
  "totalAvailable": <integer>,
  "percentage": <integer 0-100>,
  "breakdown": [
    { "criterion": "<mark criterion>", "awarded": <0 or 1>, "feedback": "<brief specific feedback>" }
  ],
  "overallFeedback": "<2-3 sentences of overall feedback>",
  "suggestions": ["<suggestion 1>", "<suggestion 2>"]
}`

  const userPrompt = `Question Reference: ${questionRef}
Topic: ${topic}
Total Marks Available: ${totalMarks}
Mark Scheme Pages: ${msPages}

QUESTION TEXT:
${questionText}

MARK SCHEME EXTRACT:
${msExcerpt}

STUDENT'S PYTHON CODE:
\`\`\`python
${studentCode}
\`\`\`

Grade this student's code against the mark scheme. Extract the specific marking criteria from the mark scheme text and award marks accordingly. Be specific in your feedback about what was correct and what was missing.`

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    })

    const raw = response.content[0].type === 'text' ? response.content[0].text : ''
    // Strip markdown fences if present
    const clean = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const result = JSON.parse(clean)
    return NextResponse.json(result)
  } catch (e) {
    console.error('Grade error:', e)
    return NextResponse.json({ error: 'Grading failed' }, { status: 500 })
  }
}
