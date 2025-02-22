import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { addRightQuery, deleteRightQuery } from '@/app/(admin)/admin/groups/edit/[group_id]/rights/model'

export const getGroupQuery = createQuery({
  name: 'getGroupQuery',
  handler: async (group_id: number) => await query('admin.groups.single', 'post', {
    group_id: group_id
  })
})

export const editGroupQuery = createQuery({
  name: 'editGroupQuery',
  handler: async payload => await query('admin.groups.edit', 'post', payload)
})

connectQuery({
  source: addRightQuery,
  fn({ result }) { return { params: result?.group_id } },
  target: getGroupQuery
})

connectQuery({
  source: deleteRightQuery,
  fn({ result }) { return { params: result?.group_id } },
  target: getGroupQuery
})

connectQuery({
  source: editGroupQuery,
  fn({ result }) { return { params: result?.group_id } },
  target: getGroupQuery
})
