import { generateText, tool } from 'ai'
import { type NextRequest, NextResponse } from 'next/server'
import z from 'zod'
import { openrouter } from '@/ai/open-router'

export async function GET(_request: NextRequest) {
  const result = await generateText({
    model: openrouter.chat('openai/chatgpt-4o-2024-11-20'),
    tools: {
      github: tool({
        description:
          'Essa ferramenta serve para buscar dados do perfil de um usuário no Github ou acessar urls da api para outras informações de usuário como lista de organizações, eventos, seguidores, seguindo.',
        inputSchema: z.object({
          username: z.string().describe('Username do usuário no Github.'),
        }),
        execute: async ({ username }) => {
          const response = await fetch(
            `https://api.github.com/users/${username}`
          )
          const data = await response.json()
          return JSON.stringify(data)
        },
      }),
      fetchHTTP: tool({
        description:
          'Essa ferramenta serve para realizar uma requisição HTTP em uma URL especificada e acessar sua resposta',
        inputSchema: z.object({
          url: z.string().describe('URL a ser requisitada'),
        }),
        execute: async ({ url }) => {
          const response = await fetch(url)
          const data = await response.text()
          return data
        },
      }),
    },
    prompt: 'Quantos repositórios públicos o usuário diego3g possui no Github?',
    onStepFinish({ toolResults }) {
      console.log(toolResults)
    },
  })

  return NextResponse.json({ message: result.text, parts: result.toolResults })
}
