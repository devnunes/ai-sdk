import { generateObject } from 'ai'
import { type NextRequest, NextResponse } from 'next/server'
import z from 'zod'
import { openrouter } from '@/ai/open-router'

export async function GET(_request: NextRequest) {
  const result = await generateObject({
    model: openrouter.chat('openai/chatgpt-4o-latest'),
    schema: z.object({
      pt: z.string().describe('Tradução para português'),
      fr: z.string().describe('Tradução para francês'),
      es: z.string().describe('Tradução para espanhol'),
    }),
    prompt: 'Traduza "hello world" para diferentes idiomas!',
    system:
      'Você é uma AI especializada em tradução, sempre retorne da maneira mais sucinta possível.',
  })

  return NextResponse.json({ message: result.object })
}
