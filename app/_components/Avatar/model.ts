'use client'

import { cache, createQuery, inMemoryCache } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore } from 'effector'
import {
  acceptFriendQuery,
  addFriendQuery,
  rejectFriendQuery,
  removeFriendQuery
} from '@/app/(common)/account/friends/model'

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
  .on([
    addFriendQuery.$data,
    removeFriendQuery.$data,
    rejectFriendQuery.$data,
    acceptFriendQuery.$data
  ], (st, pl) => {
    if (pl?.type === 'success') return { ...st, actions: pl.state }
    return st
  })