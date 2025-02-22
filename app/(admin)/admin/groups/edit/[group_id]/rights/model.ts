import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const addRightQuery = createQuery({
  name: 'addRightQuery',
  handler: async payload => await query('admin.groups.rightsCreate', 'post', payload)
})

export const deleteRightQuery = createQuery({
  name: 'deleteRightQuery',
  handler: async payload => await query('admin.groups.rightsDelete', 'post', payload)
})

export const resortRightQuery = createQuery({
  name: 'resortRightQuery',
  handler: async (data: any[]) => await query('admin.groups.rightsResort', 'post', {
    data: data
  })
})