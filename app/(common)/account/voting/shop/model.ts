import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const votingShopQuery = createQuery({
  name: 'votingShopQuery',
  handler: async () => await query('voting.shop')
})

export const votingBuySaleQuery = createQuery({
  name: 'votingBuySaleQuery',
  handler: async (percent: number) => await query('voting.buySale', 'post', {
    percent: percent
  })
})

connectQuery({
  source: votingBuySaleQuery,
  target: votingShopQuery
})