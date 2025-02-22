import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openCreateKitModal = createEvent<StateKitModal>()
export const closeCreateKitModal = createEvent()

export interface StateKitModal {
  mod_pack_id: number
  mod_pack_name?: string
}

export const $isOpen = createStore<false | StateKitModal>(false)
  .on(closeCreateKitModal, () => false)
  .on(openCreateKitModal, (_, pl) => pl)

export const createKitQuery = createQuery({
  name: 'createKitQuery',
  handler: async payload => await query('admin.mod_packs.shopKitCreate', 'post', payload)
})