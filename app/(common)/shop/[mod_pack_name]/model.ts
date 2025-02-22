import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const getItemsQuery = createQuery({
  name: 'getItemsQuery',
  handler: async payload => await query('shop.getItems', 'post', payload)
})