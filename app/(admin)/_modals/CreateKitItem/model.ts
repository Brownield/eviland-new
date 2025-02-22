import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openCreateKitItemModal = createEvent<number>()
export const closeCreateKitItemModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeCreateKitItemModal, () => false)
  .on(openCreateKitItemModal, (_, pl) => pl)

export const searchKitItemsQuery = createQuery({
  name: 'searchKitItemsQuery',
  handler: async payload => await query('admin.mod_packs.shopKitItemSearch', 'post', payload)
})

export const addKitItemQuery = createQuery({
  name: 'addKitItemQuery',
  handler: async payload => await query('admin.mod_packs.shopKitItemAdd', 'post', payload)
})