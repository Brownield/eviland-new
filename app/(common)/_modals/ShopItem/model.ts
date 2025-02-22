import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openShopItemModal = createEvent<StateShopItemModal>()
export const closeShopItemModal = createEvent()

export interface StateShopItemModal {
  mod_pack_id: number
  item_id?: number
}

export const $isOpen = createStore<false | StateShopItemModal>(false)
  .on(closeShopItemModal, () => false)
  .on(openShopItemModal, (_, pl) => pl)

export const shopItemModalQuery = createQuery({
  name: 'shopItemModalQuery',
  handler: async payload => await query('shop.getItemsModal', 'post', payload)
})

export const payItemQuery = createQuery({
  name: 'payItemQuery',
  handler: async payload => await query('shop.payItem', 'post', payload)
})