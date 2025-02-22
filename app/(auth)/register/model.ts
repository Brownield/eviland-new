import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createEvent, createStore, sample } from 'effector'

export const registerQuery = createQuery({
  name: 'registerQuery',
  handler: async payload => await query('auth.register', 'post', payload)
})

export const stepEvent = createEvent<number>()

export const $step = createStore<number>(1)
  .on(registerQuery.$data, (st, pl) => pl?.type === 'success' ? st + 1 : st)
  .on(stepEvent, (_, step) => step)

sample({
  clock: stepEvent,
  target: registerQuery.reset
})

interface State {
  username?: string
  password?: string
  email?: string
  type?: string
}

export const $state = createStore<State>({})
  .on(registerQuery.$data, (st, pl) => pl?.type === 'success' ? { ...st, ...pl } : st)