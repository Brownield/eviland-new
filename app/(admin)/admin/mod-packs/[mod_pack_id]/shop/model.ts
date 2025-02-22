import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const searchItemsQuery = createQuery({
  name: 'searchItemsQuery',
  handler: async payload => await query('admin.mod_packs.shopItems', 'post', payload)
})

export const searchItemsCreatedQuery = createQuery({
  name: 'searchItemsCreatedQuery',
  handler: async payload => await query('admin.mod_packs.shopItemsCreated', 'post', payload)
})