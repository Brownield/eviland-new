import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const refPageQuery = createQuery({
  name: 'refPageQuery',
  handler: async () => await query('user.refLinks')
})

export const addLinkQuery = createQuery({
  name: 'addLinkQuery',
  handler: async () => await query('user.refLinkAdd')
})

export const deleteLinkQuery = createQuery({
  name: 'deleteLinkQuery',
  handler: async (link_id) => await query('user.refLinkDelete', 'post', {
    link_id: link_id
  })
})

connectQuery({
  source: addLinkQuery,
  target: refPageQuery
})

connectQuery({
  source: deleteLinkQuery,
  target: refPageQuery
})