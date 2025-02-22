import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openCreateModModal = createEvent<StateModModal>()
export const closeCreateModModal = createEvent()

export interface StateModModal {
  mod_pack_id: number
  mod_pack_name?: string
}

export const $isOpen = createStore<false | StateModModal>(false)
  .on(closeCreateModModal, () => false)
  .on(openCreateModModal, (_, pl) => pl)

export const createModQuery = createQuery({
  name: 'createModQuery',
  handler: async payload => await query('admin.mod_packs.modsCreate', 'post', payload)
})

export const searchParentModQuery = createQuery({
  name: 'searchParentModQuery',
  handler: async payload => await query('admin.mod_packs.modsSearchParent', 'post', payload)
})