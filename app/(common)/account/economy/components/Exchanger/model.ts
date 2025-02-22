import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const exchangeCoinsQuery = createQuery({
  name: 'exchangeCoinsQuery',
  handler: async payload => await query('user.exchange', 'post', payload)
})