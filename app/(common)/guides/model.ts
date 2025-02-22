import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const listArticlesQuery = createQuery({
  name: 'listArticlesQuery',
  handler: async payload => await query('articles.list', 'post', payload)
})