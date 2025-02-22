'use client'

import { cache, createQuery } from '@farfetched/core'
import { createEvent, createStore, sample } from 'effector'
import { loginQuery } from '@/app/(auth)/login/model'
import { query } from '@/app/lib/query'
import { exchangeCoinsQuery } from '@/app/(common)/account/economy/components/Exchanger/model'
import { registerQuery } from '@/app/(auth)/register/model'
import { payItemQuery } from '@/app/(common)/_modals/ShopItem/model'
import { shopPayKitQuery } from '@/app/(common)/_modals/ShopKit/model'


export const pullQuery = createQuery({
  name: 'commonPullQuery',
  handler: async (location?: string) => await query('pulls.common', 'post', {
    location: location
  })
})

const logoutQuery = createQuery({
  name: 'logoutQuery',
  handler: async () => await query('auth.logout')
})

export const commonQuery = createQuery({
  name: 'commonQuery',
  handler: async () => await query('common.init')
})
cache(commonQuery)

commonQuery.start()

export const logout = createEvent()
logout.watch(logoutQuery.start)

logoutQuery.finished.success.watch(() => {
  window?.location?.reload()
})

interface Session {
  username: string,
  coins: number
}

interface InitResponse {
  mod_packs: {
    list: any[],
    online: {
      current: number
    }
  },
  session?: Session | any
  loading: boolean
}

export const $common = createStore<InitResponse>({
  mod_packs: {
    list: [],
    online: {
      current: 0
    }
  },
  session: false,
  loading: true
})
  .on(commonQuery.$data, (_, res) => res)
  .on(commonQuery.$pending, (st, pl) => ({ ...st, loading: pl }))
  .on(loginQuery.$data, (st: InitResponse, { type, session }) => {
    if (type !== 'success') return st
    if (session?.type !== 'completed') return st
    return { ...st, session: session }
  })
  .on(exchangeCoinsQuery.$data, (st: InitResponse, { type, coins }) => {
    if (type !== 'success') return st
    return { ...st, session: { ...st.session, coins: coins } }
  })
  .on(payItemQuery.$data, (st: InitResponse, { type, balance }) => {
    if (type !== 'success') return st
    return { ...st, session: { ...st.session, coins: balance } }
  })
  .on(shopPayKitQuery.$data, (st: InitResponse, { type, balance }) => {
    if (type !== 'success') return st
    return { ...st, session: { ...st.session, coins: balance } }
  })
  .on(registerQuery.$data, (st: InitResponse, data) => {
    if (!data?.session) return st
    return { ...st, session: data.session }
  })

pullQuery.start('/')

sample({
  clock: pullQuery.$data,
  filter: res => typeof window !== 'undefined' && res?.type === 'reconnect',
  fn: () => window.location?.pathname,
  target: pullQuery.start
})

sample({
  clock: pullQuery.$data,
  source: $common,
  filter: (_, res) => res?.type === 'reconnect',
  fn: (state, payload) => ({ ...state, mod_packs: payload.mod_packs }),
  target: $common
})