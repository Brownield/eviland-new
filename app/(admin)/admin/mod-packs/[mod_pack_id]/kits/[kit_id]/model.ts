import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { addKitItemQuery } from '@/app/(admin)/_modals/CreateKitItem/model'

export const getAdminKitQuery = createQuery({
  name: 'getAdminKitQuery',
  handler: async (kit_id: number) => await query('admin.mod_packs.shopKit', 'post', {
    kit_id: kit_id
  })
})

export const deleteKitItemQuery = createQuery({
  name: 'deleteKitItemQuery',
  handler: async (kit_item_id: number) => await query('admin.mod_packs.shopKitItemDelete', 'post', {
    kit_item_id: kit_item_id
  })
})

connectQuery({
  source: addKitItemQuery,
  fn({ result }) { return { params: result?.kit_id } },
  target: getAdminKitQuery
})

connectQuery({
  source: deleteKitItemQuery,
  fn({ result }) { return { params: result?.kit_id } },
  target: getAdminKitQuery
})