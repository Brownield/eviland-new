import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getAdminEnvironmentQuery = createQuery({
  name: 'getAdminEnvironmentQuery',
  handler: async () => await query('admin.general.env')
})