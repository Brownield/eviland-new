import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { addFriendQuery, declineSuggestFriendQuery } from '@/app/(common)/account/friends/model'

export const  listFriendsQuery = createQuery({
  name: 'listFriendsQuery',
  handler: async () => await query('friends.get')
})

connectQuery({
  source: {
    add: addFriendQuery,
    declineSuggest: declineSuggestFriendQuery
  },
  target: listFriendsQuery
})