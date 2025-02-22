import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore } from 'effector'
import {
  acceptFriendQuery,
  addFriendQuery,
  rejectFriendQuery,
  removeFriendQuery
} from '@/app/(common)/account/friends/model'

export const profileQuery = createQuery({
  name: 'profileQuery',
  handler: async (username: string) => await query('profile.get', 'post', {
    username: username
  })
})

export const $profile = createStore<any>(null)
  .on(profileQuery.$data, (_, pl) => pl)
  .on([
    addFriendQuery.$data,
    removeFriendQuery.$data,
    rejectFriendQuery.$data,
    acceptFriendQuery.$data
  ], (st, pl) => {
    if (pl?.type === 'success') return { ...st, actions: pl.state }
    return st
  })