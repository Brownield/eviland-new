import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createEvent, createStore } from 'effector'

export const recoveryPasswordQuery = createQuery({
  name: 'recoveryPasswordQuery',
  handler: async payload => await query('auth.recoveryPassword', 'post', payload)
})

interface State {
  username?: string
  email?: string
  type?: string
}

export const $state = createStore<State>({})
  .on(recoveryPasswordQuery.$data, (st, pl) => pl?.type === 'success' ? { ...st, ...pl } : st)

export const back = createEvent()

export const $step = createStore<number>(1)
  .on(recoveryPasswordQuery.$data, (st, pl) => pl?.type === 'success' ? st + 1 : st)
  .on(back, () => 1)