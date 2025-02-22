import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const integrationsQuery = createQuery({
  name: 'integrationsQuery',
  handler: async () => await query('user.integrations')
})

export const integrationWaitQuery = createQuery({
  name: 'integrationWaitQuery',
  handler: async () => await query('pulls.integration')
})

export const integrationDeleteQuery = createQuery({
  name: 'integrationDeleteQuery',
  handler: async (id: number) => await query('user.integrations', 'delete', {
    id: id
  })
})

connectQuery({
  source: integrationDeleteQuery,
  target: integrationsQuery
})

connectQuery({
  source: integrationWaitQuery,
  target: integrationsQuery
})