import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openChangePasswordModal = createEvent()
export const closeChangePasswordModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeChangePasswordModal, () => false)
  .on(openChangePasswordModal, () => true)

export const changePasswordQuery = createQuery({
  name: 'changePasswordQuery',
  handler: async payload => await query('user.password', 'put', payload)
})