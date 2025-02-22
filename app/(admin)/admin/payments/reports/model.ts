import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getReportPaymentQuery = createQuery({
  name: 'getReportPaymentQuery',
  handler: async payload => await query('admin.payments.perMonth', 'post', payload)
})