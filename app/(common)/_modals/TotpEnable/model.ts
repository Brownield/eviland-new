import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openTotpEnableModal = createEvent()
export const closeTotpEnableModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeTotpEnableModal, () => false)
  .on(openTotpEnableModal, () => true)

export const prepareTotpQuery = createQuery({
  name: 'prepareTotpQuery',
  handler: async () => await query('user.totpPrepare')
})

export const enableTotpQuery = createQuery({
  name: 'enableTotpQuery',
  handler: async payload => await query('user.totpCreate', 'post', payload)
})