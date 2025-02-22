import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const settingsQuery = createQuery({
  name: 'settingsQuery',
  handler: async () => await query('user.settings')
})

export const changePersonalQuery = createQuery({
  name: 'changePersonalQuery',
  handler: async payload => await query('user.changePersonal', 'post', payload)
})

connectQuery({
  source: changePersonalQuery,
  target: settingsQuery
})

