import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openComplaintModal = createEvent<string>()
export const closeComplaintModal = createEvent()

export const $isOpen = createStore<false | string>(false)
  .on(closeComplaintModal, () => false)
  .on(openComplaintModal, (_, username) => username)

export const complaintQuery = createQuery({
  name: 'complaintQuery',
  handler: async payload => await query('common.complaint', 'post', payload)
})