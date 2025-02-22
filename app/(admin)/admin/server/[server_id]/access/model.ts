import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { giveServerAccessQuery } from '@/app/(admin)/_modals/GiveServerAccess/model'


export const getServerAccessQuery = createQuery({
  name: 'getServerAccessQuery',
  handler: async (server_id: number) => await query('admin.servers.access', 'post', {
    server_id: server_id
  })
})

export const deleteServerRightQuery = createQuery({
  name: 'deleteServerRightQuery',
  handler: async payload => await query('admin.servers.accessDelete', 'post', payload)
})

connectQuery({
  source: deleteServerRightQuery,
  fn({ result }) { return { params: result?.server_id } },
  target: getServerAccessQuery
})

connectQuery({
  source: giveServerAccessQuery,
  fn({ result }) { return { params: result?.server_id } },
  target: getServerAccessQuery
})