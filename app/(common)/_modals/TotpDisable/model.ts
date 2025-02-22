import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openTotpDisableModal = createEvent()
export const closeTotpDisableModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeTotpDisableModal, () => false)
  .on(openTotpDisableModal, () => true)

export const disableTotpQuery = createQuery({
  name: 'disableTotpQuery',
  handler: async payload => await query('user.totpDisable', 'post', payload)
})