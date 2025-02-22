import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getPaymentsQuery = createQuery({
  name: 'getPaymentsQuery',
  handler: async () => await query('admin.payments.statistics')
})