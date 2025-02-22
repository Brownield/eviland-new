import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { exchangeCoinsQuery } from './components/Exchanger/model'
import { transferSubCoinsQuery } from './components/Transfer/model'

export const economyQuery = createQuery({
  name: 'economyQuery',
  handler: async () => await query('economy.page')
})

connectQuery({
  source: exchangeCoinsQuery,
  target: economyQuery
})

connectQuery({
  source: transferSubCoinsQuery,
  target: economyQuery
})