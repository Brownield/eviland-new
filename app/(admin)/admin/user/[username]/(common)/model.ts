import { connectQuery, createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { changeCoinsQuery } from '@/app/(admin)/_modals/ChangeCoins/model'

export const getAdminUserInfoQuery = createQuery({
  name: 'getAdminUserInfoQuery',
  handler: async (username: string) => await query('admin.users.single', 'post', {
    username: username
  })
})

connectQuery({
  source: changeCoinsQuery,
  fn({ result }) { return { params: result?.username } },
  target: getAdminUserInfoQuery
})

export const changeUserPasswordQuery = createQuery({
  name: 'changeUserPasswordQuery',
  handler: async (user_id: string) => await query('admin.users.changePassword', 'post', {
    user_id: user_id
  })
})