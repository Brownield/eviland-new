import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const suspendQuery = createQuery({
  name: 'suspendQuery',
  handler: async (username: string) => await query('auth.suspend', 'post', {
    username: username
  })
})