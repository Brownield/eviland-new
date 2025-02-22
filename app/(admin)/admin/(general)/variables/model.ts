import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getAdminVariablesQuery = createQuery({
  name: 'getAdminVariablesQuery',
  handler: async () => await query('admin.general.vars')
})

export const changeAdminVariablesQuery = createQuery({
  name: 'changeAdminVariablesQuery',
  handler: async vars => await query('admin.general.editVars', 'post', {
    state: vars
  })
})

connectQuery({
  source: changeAdminVariablesQuery,
  target: getAdminVariablesQuery
})