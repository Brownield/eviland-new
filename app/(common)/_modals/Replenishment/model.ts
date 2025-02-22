import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openReplenishmentModal = createEvent()
export const closeReplenishmentModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeReplenishmentModal, () => false)
  .on(openReplenishmentModal, () => true)

export const prepareQuery = createQuery({
  name: 'prepareReplenishmentModalQuery',
  handler: async () => await query('pay.sales')
})

export const sumQuery = createQuery({
  name: 'sumReplenishmentQuery',
  handler: async payload => await query('pay.sum', 'post', payload)
})

export let waitController = new AbortController()
export const waitQuery = createQuery({
  name: 'waitReplenishmentQuery',
  handler: async () => {

    waitController = new AbortController()

    return await query('pulls.pay', 'get', undefined, waitController)
  }
})