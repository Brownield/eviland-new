import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { addAccessQuery } from '@/app/(admin)/_modals/AddAccessRight/model'

export const getRightsUserQuery = createQuery({
  name: 'getRightsUserQuery',
  handler: async (username: string) => await query('admin.users.rights', 'post', {
    username: username
  })
})

export const deleteRightQuery = createQuery({
  name: 'deleteRightQuery',
  handler: async (right_id: number) => await query('admin.users.removeRight', 'post', {
    right_id: right_id
  })
})

connectQuery({
  source: deleteRightQuery,
  fn({ result }) { return { params: result?.username } },
  target: getRightsUserQuery
})

connectQuery({
  source: addAccessQuery,
  fn({ result }) { return { params: result?.username } },
  target: getRightsUserQuery
})