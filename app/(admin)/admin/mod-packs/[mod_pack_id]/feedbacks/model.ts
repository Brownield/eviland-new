import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createEvent, createStore } from 'effector'

type Feedback = {
  id: number,
  smile: number,
  user: {
    id: number,
    username: string
  },
  created_time: string,
  particular?: string,
  details?: string,
}

export const getModPackFeedbacksQuery = createQuery({
  name: 'getModPackFeedbacksQuery',
  handler: async payload => await query('admin.mod_packs.feedbacks', 'post', payload)
})

export const resetFeedbacks = createEvent()

export const $feedbacks = createStore<Feedback[]>([])
  .on(getModPackFeedbacksQuery.$data, (st, pl) => [ ...st, ...pl?.list ])
  .on(resetFeedbacks, () => [])