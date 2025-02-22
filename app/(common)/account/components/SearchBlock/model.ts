import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const searchUsersQuery = createQuery({
  name: 'searchUsersQuery',
  handler: async (username: string) => await query('user.search', 'post', {
    username: username
  })
})