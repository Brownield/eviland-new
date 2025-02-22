import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { sample } from 'effector'
import { $commonAdmin } from '@/app/(admin)/admin/model'

export const complaintsQuery = createQuery({
  name: 'complaintsQuery',
  handler: async (mod_pack_id = null) => await query('admin.general.complaints', 'post', {
    mod_pack_id: mod_pack_id
  })
})

export const complaintsAcceptQuery = createQuery({
  name: 'complaintsAcceptQuery',
  handler: async (complaint_id) => await query('admin.general.complaintsAccept', 'post', {
    complaint_id: complaint_id
  })
})

export const complaintsDeclineQuery = createQuery({
  name: 'complaintsDeclineQuery',
  handler: async (complaint_id) => await query('admin.general.complaintsDecline', 'post', {
    complaint_id: complaint_id
  })
})

sample({
  clock: [ complaintsAcceptQuery.$data, complaintsDeclineQuery.$data ],
  filter: (_, res) => res?.type === 'success',
  source: $commonAdmin,
  fn: (state) => ({ ...state, tips: { ...state.tips, complaints: state.tips.complaints - 1 } }),
  target: $commonAdmin
})