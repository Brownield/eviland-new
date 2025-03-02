'use client'

import { query } from '@/app/lib/query'
import { cache, createQuery, inMemoryCache } from '@farfetched/core'
import { createStore } from 'effector'


export const miniProfileQuery = createQuery({
  name: 'MiniProfileQuery',
  handler: async (username: string) => await query('user.profile', 'post', {
    username: username
  })
})

cache(miniProfileQuery, {
  staleAfter: '45m',
  adapter: inMemoryCache({
    maxAge: '45m'
  })
})

export const $user = createStore<any>(null)
  .on(miniProfileQuery.$data, (_, pl) => pl)