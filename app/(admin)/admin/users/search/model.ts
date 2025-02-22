import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const searchAdminUsersQuery = createQuery({
  name: 'searchAdminUsersQuery',
  handler: async (str: string) => await query('admin.users.search', 'post', {
    string: str
  })
})