import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore, sample } from 'effector'

export const getServerQuery = createQuery({
  name: 'getServerQuery',
  handler: async (server_id: number) => await query('admin.servers.single', 'post', {
    server_id: server_id
  })
})

export let consoleAbortController = new AbortController()
export const serverConsolePullQuery = createQuery({
  name: 'serverConsolePullQuery',
  handler: async (server_id: number) => {

    consoleAbortController = new AbortController()

    return await query('admin.servers.pull', 'post', {
      server_id: server_id
    }, consoleAbortController)
  }
})

export const $server = createStore<any>(null)
  .on(getServerQuery.$data, (_, pl) => pl)
  .on(serverConsolePullQuery.$data, (_, pl) => pl)