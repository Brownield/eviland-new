import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { enableTotpQuery } from '@/app/(common)/_modals/TotpEnable/model'
import { disableTotpQuery } from '@/app/(common)/_modals/TotpDisable/model'
import { changePasswordQuery } from '@/app/(common)/_modals/ChangePassword/model'

export const secureQuery = createQuery({
  name: 'secureQuery',
  handler: async () => await query('user.secure')
})

export const changeVkCodes = createQuery({
  name: 'changeVkCodes',
  handler: async (type: boolean) => await query('user.changeVkCodes', 'post', {
    type: type
  })
})

export const changeMaxFailedLoginsQuery = createQuery({
  name: 'changeMaxFailedLoginsQuery',
  handler: async (value: number) => await query('user.changeMaxFailedLogins', 'post', {
    value: value
  })
})

connectQuery({
  source: enableTotpQuery,
  target: secureQuery
})

connectQuery({
  source: disableTotpQuery,
  target: secureQuery
})

connectQuery({
  source: changeVkCodes,
  target: secureQuery
})

connectQuery({
  source: changeMaxFailedLoginsQuery,
  target: secureQuery
})

connectQuery({
  source: changePasswordQuery,
  target: secureQuery
})