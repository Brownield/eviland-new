import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openGiveServerAccessModal = createEvent<StateAccessModal>()
export const closeGiveServerAccessModal = createEvent()

export interface StateAccessModal {
  server_id: number
  type: boolean
}

export const $isOpen = createStore<false | StateAccessModal>(false)
  .on(closeGiveServerAccessModal, () => false)
  .on(openGiveServerAccessModal, (_, pl) => pl)

export const giveServerAccessQuery = createQuery({
  name: 'giveServerAccessQuery',
  handler: async payload => await query('admin.servers.accessGive', 'post', payload)
})