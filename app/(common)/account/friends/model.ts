import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const rejectFriendQuery = createQuery({
  name: 'rejectFriendQuery',
  handler: async (username: string) => await query('friends.reject', 'post', {
    username: username
  })
})

export const removeFriendQuery = createQuery({
  name: 'removeFriendQuery',
  handler: async (username: string) => await query('friends.remove', 'post', {
    username: username
  })
})

export const acceptFriendQuery = createQuery({
  name: 'acceptFriendQuery',
  handler: async (username: string) => await query('friends.accept', 'post', {
    username: username
  })
})

export const addFriendQuery = createQuery({
  name: 'addFriendQuery',
  handler: async (username: string) => await query('friends.add', 'post', {
    username: username
  })
})

export const declineSuggestFriendQuery = createQuery({
  name: 'declineSuggestFriendQuery',
  handler: async (id: number) => await query('friends.declineSuggest', 'post', {
    id: id
  })
})