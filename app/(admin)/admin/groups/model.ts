import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getAdminStaffQuery = createQuery({
  name: 'getAdminStaffQuery',
  handler: async () => await query('admin.groups.staff')
})