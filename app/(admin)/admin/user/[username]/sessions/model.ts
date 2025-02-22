import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getSessionUserQuery = createQuery({
  name: 'getSessionUserQuery',
  handler: async (username: string) => await query('admin.users.sessions', 'post', {
    username: username
  })
})

export const deleteSessionQuery = createQuery({
  name: 'deleteSessionQuery',
  handler: async (session_id: string) => await query('admin.users.deleteSession', 'post', {
    session_id: session_id
  })
})

connectQuery({
  source: deleteSessionQuery,
  fn({ result }) { return { params: result?.username } },
  target: getSessionUserQuery
})