import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const groupsByModPackQuery = createQuery({
  name: 'groupsByModPackQuery',
  handler: async (mod_pack_id: number) => await query('admin.groups.list', 'post', {
    mod_pack_id: mod_pack_id
  })
})