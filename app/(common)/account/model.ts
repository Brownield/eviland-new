import { query } from '@/app/lib/query'
import { query_new } from '@/app/lib/query_new'
import { createQuery } from '@farfetched/core'

export const accountQuery = createQuery({
  name: 'accountQuery',
  handler: async () => await query_new('account/me')
})

export const changeStatusQuery = createQuery({
  name: 'changeStatusQuery',
  handler: async (value: string) => await query('user.statusText', 'put', {
    value: value
  })
})