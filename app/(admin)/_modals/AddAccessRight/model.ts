import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openAddAccessRightModal = createEvent<number>()
export const closeAddAccessRightModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeAddAccessRightModal, () => false)
  .on(openAddAccessRightModal, (_, affair_id) => affair_id)

export const addAccessRightModalQuery = createQuery({
  name: 'addAccessRightModalQuery',
  handler: async (affair_id: number) => await query('admin.users.getRightModal', 'post', {
    affair_id: affair_id
  })
})

export const addAccessQuery = createQuery({
  name: 'addAccessQuery',
  handler: async payload => await query('admin.users.addRight', 'post', payload)
})