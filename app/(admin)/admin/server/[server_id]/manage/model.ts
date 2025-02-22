import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getServerManageQuery = createQuery({
  name: 'getServerManageQuery',
  handler: async (server_id: number) => await query('admin.servers.environment', 'post', {
    server_id: server_id
  })
})

export const editServerQuery = createQuery({
  name: 'editServerQuery',
  handler: async payload => await query('admin.servers.editEnvironment', 'post', payload)
})

connectQuery({
  source: editServerQuery,
  fn({ result }) { return { params: result?.server_id } },
  target: getServerManageQuery
})