import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createModQuery } from '@/app/(admin)/_modals/CreateMod/model'

export const getAdminModsQuery = createQuery({
  name: 'getAdminModsQuery',
  handler: async (mod_pack_id: number) => await query('admin.mod_packs.mods', 'post', {
    mod_pack_id: mod_pack_id
  })
})

export const deleteModQuery = createQuery({
  name: 'deleteModQuery',
  handler: async payload => await query('admin.mod_packs.modsDelete', 'post', payload)
})

export const toggleVisibleModQuery = createQuery({
  name: 'toggleVisibleModQuery',
  handler: async payload => await query('admin.mod_packs.modsToggleVisible', 'post', payload)
})

export const searchModsQuery = createQuery({
  name: 'searchModsQuery',
  handler: async payload => await query('admin.mod_packs.modsSearch', 'post', payload)
})

export const addModQuery = createQuery({
  name: 'addModQuery',
  handler: async payload => await query('admin.mod_packs.modsAdd', 'post', payload)
})

connectQuery({
  source: toggleVisibleModQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getAdminModsQuery
})

connectQuery({
  source: deleteModQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getAdminModsQuery
})

connectQuery({
  source: addModQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getAdminModsQuery
})

connectQuery({
  source: createModQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getAdminModsQuery
})