import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { rejectFriendQuery } from '@/app/(common)/account/friends/model'

export const sentFriendsQuery = createQuery({
  name: 'sentFriendsQuery',
  handler: async () => await query('friends.sent')
})

connectQuery({
  source: rejectFriendQuery,
  target: sentFriendsQuery
})