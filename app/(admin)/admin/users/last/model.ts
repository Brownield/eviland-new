import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getLastRegistersQuery = createQuery({
  name: 'getLastRegistersQuery',
  handler: async () => await query('admin.users.last')
})