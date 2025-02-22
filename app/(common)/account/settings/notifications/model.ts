import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const notificationsQuery = createQuery({
  name: 'notificationsQuery',
  handler: async () => await query('user.notificationsSettings')
})

export const notificationsUpdateQuery = createQuery({
  name: 'notificationsUpdateQuery',
  handler: async payload => await query('user.notificationsUpdate', 'post', payload)
})

connectQuery({
  source: notificationsUpdateQuery,
  target: notificationsQuery
})