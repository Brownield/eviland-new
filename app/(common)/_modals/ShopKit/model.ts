import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openShopKitModal = createEvent<StateShopKitModal>()
export const closeShopKitModal = createEvent()

export interface StateShopKitModal {
  mod_pack_id: number
  kit_id?: string
}

export const $isOpen = createStore<false | StateShopKitModal>(false)
  .on(closeShopKitModal, () => false)
  .on(openShopKitModal, (_, pl) => pl)

export const shopKitModalQuery = createQuery({
  name: 'shopKitModalQuery',
  handler: async payload => await query('shop.getKitModal', 'post', payload)
})

export const shopPayKitQuery = createQuery({
  name: 'shopPayKitQuery',
  handler: async payload => await query('shop.payKit', 'post', payload)
})