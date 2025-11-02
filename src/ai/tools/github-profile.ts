import { tool } from 'ai'
import z from 'zod'
import { github } from '@/lib/octokit'

export const githubProfile = tool({
  description:
    'Essa ferramenta serve para buscar dados do perfil de um usuário no Github ou acessar urls da api para outras informações de usuário como lista de organizações, eventos, seguidores, seguindo.',
  inputSchema: z.object({
    username: z.string().describe('Username do usuário no Github.'),
  }),
  execute: async ({ username }) => {
    const response = await github.users.getByUsername({ username })

    return response.data
  },
})
