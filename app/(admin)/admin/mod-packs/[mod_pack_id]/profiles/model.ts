import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getModPackProfileQuery = createQuery({
  name: 'getModPackClientsQuery',
  handler: async payload => await query('admin.mod_packs.profile', 'post', payload)
})

export const editModPackProfileQuery = createQuery({
  name: 'editModPackClientsQuery',
  handler: async payload => await query('admin.mod_packs.profileEdit', 'post', payload)
})

export const createModPackProfileQuery = createQuery({
  name: 'createModPackProfileQuery',
  handler: async (mod_pack_id: number) => await query('admin.mod_packs.profileCreate', 'post', {
    mod_pack_id: mod_pack_id
  })
})

export const deleteModPackProfileQuery = createQuery({
  name: 'deleteModPackProfileQuery',
  handler: async (profile_id: number) => await query('admin.mod_packs.profileDelete', 'post', {
    profile_id: profile_id
  })
})

connectQuery({
  source: editModPackProfileQuery,
  fn({ result }) {
    return {
      params: {
        mod_pack_id: result?.mod_pack_id,
        profile_id: result?.profile_id
      }
    }
  },
  target: getModPackProfileQuery
})

connectQuery({
  source: createModPackProfileQuery,
  fn({ result }) {
    return {
      params: {
        mod_pack_id: result?.mod_pack_id,
        profile_id: result?.profile_id
      }
    }
  },
  target: getModPackProfileQuery
})