'use client'

import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const loginQuery = createQuery({
  name: 'LoginQuery',
  handler: async data => await query('auth.login', 'post', data)
})