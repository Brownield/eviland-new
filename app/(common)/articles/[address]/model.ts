import { createQuery } from '@farfetched/core'
import { query } from '@/app/lib/query'
import { createEvent, createStore, sample } from 'effector'

export const articleQuery = createQuery({
  name: 'articleQuery',
  handler: async (address: string) => await query('articles.single', 'post', {
    address: address
  })
})

export const editArticleQuery = createQuery({
  name: 'editArticleQuery',
  handler: async payload => await query('articles.edit', 'post', payload)
})

export const createArticleQuery = createQuery({
  name: 'createArticleQuery',
  handler: async () => await query('articles.create', 'post')
})

export const deleteArticleQuery = createQuery({
  name: 'deleteArticleQuery',
  handler: async (article_id: number) => await query('articles.delete', 'post', {
    article_id: article_id
  })
})

export const changeTitle = createEvent<string>()
export const resetTitle = createEvent()

export const $title = createStore<string>('')
  .on(articleQuery.$data, (_, pl) => pl?.title ?? '')
  .on(changeTitle, (_, newTitle) => newTitle)

sample({
  source: articleQuery.$data,
  clock: resetTitle,
  fn: source => source.title,
  target: $title
})