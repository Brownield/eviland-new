import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getStatisticsUsersQuery = createQuery({
  name: 'getStatisticsUsersQuery',
  handler: async () => await query('admin.users.get')
})