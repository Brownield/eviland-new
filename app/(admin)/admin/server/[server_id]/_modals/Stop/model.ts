import { createEvent, createStore } from 'effector'

export const openStopServerModal = createEvent<number>()
export const closeStopServerModal = createEvent()

export const $isOpen = createStore<false | number>(false)
  .on(closeStopServerModal, () => false)
  .on(openStopServerModal, (_, pl) => pl)