import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openShopItemModal = createEvent<StateItemModal>()
export const closeShopItemModal = createEvent()

export interface StateItemModal {
  mod_pack_id: number,
  item_id?: number,
  associative_id?: number
}

export const $isOpen = createStore<false | StateItemModal>(false)
  .on(closeShopItemModal, () => false)
  .on(openShopItemModal, (_, pl) => pl)

export const getShopItemModalQuery = createQuery({
  name: 'getShopItemModalQuery',
  handler: async payload => await query('admin.mod_packs.shopItemsModal', 'post', payload)
})

export const editShopItemQuery = createQuery({
  name: 'editShopItemQuery',
  handler: async payload => await query('admin.mod_packs.shopItemsSave', 'post', payload)
})

export const deleteShopItemQuery = createQuery({
  name: 'deleteShopItemQuery',
  handler: async (assoc_id: number) => await query('admin.mod_packs.shopItemsDelete', 'post', {
    assoc_id: assoc_id
  })
})