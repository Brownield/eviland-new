import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const privacyQuery = createQuery({
  name: 'privacyQuery',
  handler: async () => await query('user.privacy')
})

export const privacyUpdateQuery = createQuery({
  name: 'privacyUpdateQuery',
  handler: async payload => await query('user.setPrivacy', 'post', { data: payload })
})

connectQuery({
  source: privacyUpdateQuery,
  target: privacyQuery
})