import { createEvent, createStore } from 'effector'

export const addChunk = createEvent<string>()
export const reset = createEvent()

export const $chunks = createStore<string[]>([])
  .on(addChunk, (arr, newChunk) => [ ...arr, newChunk ])
  .on(reset, () => [])