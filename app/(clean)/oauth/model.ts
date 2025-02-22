'use client'

import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getOAuthQuery = createQuery({
  name: 'getOAuthQuery',
  handler: async (client_id: string) => await query('oauth.get', 'post', {
    client_id: client_id
  })
})

export const acceptOAuthQuery = createQuery({
  name: 'acceptOAuthQuery',
  handler: async payload => await query('oauth.accept', 'post', payload)
})