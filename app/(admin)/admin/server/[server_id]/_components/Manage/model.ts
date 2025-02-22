import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createStore, sample } from 'effector'
import { addChunk } from '@/app/(admin)/admin/server/[server_id]/_components/Console/model'
import {
  closeRestartServerModal,
  openRestartServerModal
} from '@/app/(admin)/admin/server/[server_id]/_modals/Restart/model'
import { closeStopServerModal, openStopServerModal } from '@/app/(admin)/admin/server/[server_id]/_modals/Stop/model'

export const executeCommandQuery = createQuery({
  name: 'executeCommandQuery',
  handler: async payload => await query('admin.servers.command', 'post', payload)
})

export const forceStopQuery = createQuery({
  name: 'forceStopQuery',
  handler: async (server_id: number) => await query('admin.servers.kill', 'post', {
    server_id: server_id
  })
})

export const startQuery = createQuery({
  name: 'startQuery',
  handler: async (server_id: number) => await query('admin.servers.start', 'post', {
    server_id: server_id
  })
})

export const stopQuery = createQuery({
  name: 'stopQuery',
  handler: async payload => await query('admin.servers.stop', 'post', payload)
})

export const restartQuery = createQuery({
  name: 'restartQuery',
  handler: async payload => await query('admin.servers.restart', 'post', payload)
})

sample({
  clock: [ stopQuery.$data, restartQuery.$data, startQuery.$data ],
  fn: data => {
    if (data.type !== 'success') return
    return data.log
  },
  target: addChunk
})

export const $focused = createStore<boolean>(true)

sample({
  clock: [ openRestartServerModal, openStopServerModal ],
  fn: () => false,
  target: $focused
})

sample({
  clock: [ closeRestartServerModal, closeStopServerModal ],
  fn: () => true,
  target: $focused
})