import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const latestActionsQuery = createQuery({
  name: 'latestActionsQuery',
  handler: async () => await query('admin.general.actions', 'post')
})