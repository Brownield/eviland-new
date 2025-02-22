import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const transferSubCoinsQuery = createQuery({
  name: 'transferSubCoinsQuery',
  handler: async payload => await query('user.transfer', 'post', payload)
})