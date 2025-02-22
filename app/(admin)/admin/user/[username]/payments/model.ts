import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getPaymentsUserQuery = createQuery({
  name: 'getPaymentsUserQuery',
  handler: async (username: string) => await query('admin.users.payments', 'post', {
    username: username
  })
})