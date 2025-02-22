import { createEvent, createStore, sample } from 'effector'
import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'

export const openUploadImageModal = createEvent()
export const closeUploadImageModal = createEvent()

export const $isOpen = createStore<boolean>(false)
  .on(closeUploadImageModal, () => false)
  .on(openUploadImageModal, () => true)

export const uploadArticleImageQuery = createQuery({
  name: 'uploadArticleImageQuery',
  handler: async payload => await query('picture.upload', 'post', payload, undefined, {
    'Content-Type': 'multipart/form-data'
  })
})

sample({
  clock: openUploadImageModal,
  target: uploadArticleImageQuery.reset
})