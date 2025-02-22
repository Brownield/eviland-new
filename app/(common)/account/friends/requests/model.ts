import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { acceptFriendQuery, rejectFriendQuery } from '@/app/(common)/account/friends/model'

export const requestsFriendsQuery = createQuery({
  name: 'requestsFriendsQuery',
  handler: async () => await query('friends.requests')
})

connectQuery({
  source: { reject: rejectFriendQuery, accept: acceptFriendQuery },
  target: requestsFriendsQuery
})