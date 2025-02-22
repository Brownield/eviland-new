import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openAddRoleModal = createEvent<number>()
export const closeAddRoleModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeAddRoleModal, () => false)
  .on(openAddRoleModal, (_, user_id) => user_id)

export const addRoleModalQuery = createQuery({
  name: 'addRoleModalQuery',
  handler: async payload => await query('admin.users.getRoleModal', 'post', payload)
})

export const addRoleQuery = createQuery({
  name: 'addRoleQuery',
  handler: async payload => await query('admin.users.addRole', 'post', payload)
})