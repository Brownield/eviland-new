'use client'

import { createQuery } from '@farfetched/core'
import { query_new } from '@/app/lib/query_new'

export const loginQuery = createQuery({
  name: 'LoginQuery',
  handler: async data => await query_new('session/login', 'post', data)
})