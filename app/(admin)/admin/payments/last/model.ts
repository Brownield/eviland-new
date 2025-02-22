import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore } from 'effector'

export const getPaymentsLastQuery = createQuery({
  name: 'getPaymentsLastQuery',
  handler: async (offset?: number) => await query('admin.payments.last', 'post', {
    offset: offset
  })
})

export const $list = createStore<any[]>([])
  .on(getPaymentsLastQuery.$data, (st, pl) => [ ...st, ...pl.list ])