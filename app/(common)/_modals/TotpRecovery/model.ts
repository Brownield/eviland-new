import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createEvent, createStore } from 'effector'

export const openTotpRecoveryModal = createEvent()
export const closeTotpRecoveryModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeTotpRecoveryModal, () => false)
  .on(openTotpRecoveryModal, () => true)

export const recoveryCodesTotpQuery = createQuery({
  name: 'recoveryCodesTotpQuery',
  handler: async code => await query('user.getRecoveryCodes', 'post', {
    code: code
  })
})