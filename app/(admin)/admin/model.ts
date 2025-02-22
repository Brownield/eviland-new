import { createStore } from 'effector'
import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import {
  createModPackProfileQuery,
  deleteModPackProfileQuery
} from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/profiles/model'

export const commonAdminQuery = createQuery({
  name: 'commonAdminQuery',
  handler: async () => await query('admin.general.initial')
})

export const $commonAdmin = createStore<any>({ pending: true })
  .on(commonAdminQuery.$data, (st, pl) => ({ ...st, ...pl, pending: false }))
  .on(commonAdminQuery.$error, st => ({ ...st, pending: false }))

connectQuery({
  source: createModPackProfileQuery,
  target: commonAdminQuery
})

connectQuery({
  source: deleteModPackProfileQuery,
  target: commonAdminQuery
})