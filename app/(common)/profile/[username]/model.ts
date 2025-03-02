import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore } from 'effector'


export const profileQuery = createQuery({
  name: 'profileQuery',
  handler: async (username: string) => await query('profile.get', 'post', {
    username: username
  })
})

export const $profile = createStore<any>(null)
  .on(profileQuery.$data, (_, pl) => pl)