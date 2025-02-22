import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const refTransferQuery = createQuery({
  name: 'refTransferQuery',
  handler: async (code) => await query('common.refTransfer', 'post', {
    code: code
  })
})