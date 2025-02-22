import { Query } from '@farfetched/core'

export const resetAll = (...queries: Query<any, any, any, any>[]) => {
  queries.map(query => query.reset())

  return true
}