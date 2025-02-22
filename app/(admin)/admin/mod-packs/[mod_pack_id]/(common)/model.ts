import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getModPackSingleQuery = createQuery({
  name: 'getModPackSingleQuery',
  handler: async (mod_pack_id: number) => await query('admin.mod_packs.single', 'post', {
    mod_pack_id: mod_pack_id
  })
})

export const getModPackEditQuery = createQuery({
  name: 'getModPackEditQuery',
  handler: async payload => await query('admin.mod_packs.edit', 'post', payload)
})

connectQuery({
  source: getModPackEditQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getModPackSingleQuery
})