import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const votingPageQuery = createQuery({
  name: 'votingPageQuery',
  handler: async () => await query('voting.page')
})