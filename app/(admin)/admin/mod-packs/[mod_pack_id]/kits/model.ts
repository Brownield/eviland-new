import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createKitQuery } from '@/app/(admin)/_modals/CreateKit/model'

export const getAdminKitsQuery = createQuery({
  name: 'getAdminKitsQuery',
  handler: async (mod_pack_id: number) => await query('admin.mod_packs.shopKits', 'post', {
    mod_pack_id: mod_pack_id
  })
})

connectQuery({
  source: createKitQuery,
  fn({ result }) { return { params: result?.mod_pack_id } },
  target: getAdminKitsQuery
})