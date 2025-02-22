import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openGiftCodeModal = createEvent()
export const closeGiftCodeModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeGiftCodeModal, () => false)
  .on(openGiftCodeModal, () => true)

export const giftCodeQuery = createQuery({
  name: 'giftCodeQuery',
  handler: async (code: string) => await query('user.applyCode', 'post', {
    code: code
  })
})