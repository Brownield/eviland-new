import { query } from '@/app/lib/query'
import { connectQuery, createQuery } from '@farfetched/core'

export const getSkinPageQuery = createQuery({
  name: 'getSkinPageQuery',
  handler: async () => await query('user.skinSettings')
})

export const changeSkinTypeQuery = createQuery({
  name: 'changeSkinTypeQuery',
  handler: async (f: number) => await query('user.skin', 'put', { format: f })
})

export const buyCloakQuery = createQuery({
  name: 'buyCloakQuery',
  handler: async () => await query('user.cloak')
})

export const deleteCloakQuery = createQuery({
  name: 'deleteCloakQuery',
  handler: async () => await query('user.cloak', 'delete')
})

connectQuery({
  source: changeSkinTypeQuery,
  target: getSkinPageQuery
})

connectQuery({
  source: buyCloakQuery,
  target: getSkinPageQuery
})

connectQuery({
  source: deleteCloakQuery,
  target: getSkinPageQuery
})

export const uploadSkinQuery = createQuery({
  name: 'uploadSkinQuery',
  handler: async data => await query('user.skin', 'post', data, undefined, {
    'Content-Type': 'multipart/form-data'
  })
})
export const uploadCloakQuery = createQuery({
  name: 'uploadCloakQuery',
  handler: async data => await query('user.cloak', 'post', data, undefined, {
    'Content-Type': 'multipart/form-data'
  })
})