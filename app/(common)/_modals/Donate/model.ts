import { createEvent, createStore } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openDonateModal = createEvent<DonateModalArgs>()
export const closeDonateModal = createEvent()

type DonateModalArgs = {
  group_id: number
  mod_pack_id: number
}

export const $isOpen = createStore<false | DonateModalArgs>(false)
  .on(closeDonateModal, () => false)
  .on(openDonateModal, (_, group_id) => group_id)

export const donateModalQuery = createQuery({
  name: 'donateModalQuery',
  handler: async payload => await query('donate.groupsById', 'post', payload)
})

export const payGroupModalQuery = createQuery({
  name: 'payGroupModalQuery',
  handler: async payload => await query('donate.pay', 'post', payload)
})