import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getModPackDistributionQuery = createQuery({
  name: 'getModPackDistributionQuery',
  handler: async payload => await query('admin.mod_packs.distribution', 'post', payload)
})