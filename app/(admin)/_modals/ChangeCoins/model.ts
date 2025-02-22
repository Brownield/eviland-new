import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openChangeCoinsModal = createEvent<number>()
export const closeChangeCoinsModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeChangeCoinsModal, () => false)
  .on(openChangeCoinsModal, (_, pl) => pl)

export const getCoinsModalQuery = createQuery({
  name: 'getCoinsModalQuery',
  handler: async (user_id: number) => await query('admin.users.walletModal', 'post', {
    user_id: user_id
  })
})

export const changeCoinsQuery = createQuery({
  name: 'changeCoinsQuery',
  handler: async payload => await query('admin.users.walletManage', 'post', payload)
})