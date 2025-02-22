import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getPropertiesQuery = createQuery({
  name: 'getPropertiesQuery',
  handler: async (server_id: number) => await query('admin.servers.properties', 'post', {
    server_id: server_id
  })
})

export const editPropertiesQuery = createQuery({
  name: 'editPropertiesQuery',
  handler: async payload => await query('admin.servers.editProperties', 'post', payload)
})

connectQuery({
  source: editPropertiesQuery,
  fn({ result }) { return { params: result?.server_id } },
  target: getPropertiesQuery
})