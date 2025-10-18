import { openai } from '@ai-sdk/openai'
import { generateText } from 'ai'
import { type NextRequest, NextResponse } from 'next/server'

export async function GET(_request: NextRequest) {
  const result = await generateText({
    model: openai('gpt-4o'),
    prompt: 'Traduza "Hello world para português!"',
    system:
      'Você é uma AI especializada em tradução, sempre retorne da maneira mais sucinta possível!',
  })

  return NextResponse.json({ message: result.text })
}
