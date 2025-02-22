import { createEvent, createStore } from 'effector'

export const openRestartServerModal = createEvent<number>()
export const closeRestartServerModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeRestartServerModal, () => false)
  .on(openRestartServerModal, (_, pl) => pl)