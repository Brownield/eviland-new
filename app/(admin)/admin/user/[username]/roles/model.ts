import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { addRoleQuery } from '@/app/(admin)/_modals/AddRoleModal/model'

export const getRolesUserQuery = createQuery({
  name: 'getRolesUserQuery',
  handler: async (username: string) => await query('admin.users.roles', 'post', {
    username: username
  })
})

export const deleteRoleQuery = createQuery({
  name: 'deleteRoleQuery',
  handler: async (role_id: number) => await query('admin.users.deleteRole', 'post', {
    role_id: role_id
  })
})

connectQuery({
  source: deleteRoleQuery,
  fn({ result }) { return { params: result?.username } },
  target: getRolesUserQuery
})

connectQuery({
  source: addRoleQuery,
  fn({ result }) { return { params: result?.username } },
  target: getRolesUserQuery
})