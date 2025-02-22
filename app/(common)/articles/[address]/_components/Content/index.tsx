'use client'

import { EditorContent, EditorEvents, useEditor } from '@tiptap/react'
import s from './Content.module.css'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { FormEvent, useEffect, useState } from 'react'
import { Bubble } from '@/app/(common)/articles/[address]/_components/Bubble'
import { Underline } from '@tiptap/extension-underline'
import { useConfirmModal, useDebounce } from '@/app/lib/hooks'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $title, deleteArticleQuery, editArticleQuery, resetTitle } from '@/app/(common)/articles/[address]/model'
import { useRouter } from 'next/navigation'
import { nanoid } from 'nanoid'
import { Tip } from '@/app/_components/Tip'
import { Input } from '@/app/_components/Input'

type ContentProps = {
  state: any,
  editMode: boolean
  setEditMode: (v: boolean) => void
}

const extensions = [
  StarterKit,
  Image,
  Underline
]

export const Content = ({ state, editMode, setEditMode }: ContentProps) => {

  const [ data, setData ] = useState('')

  const onUpdate = ({ editor }: EditorEvents['update']) => {
    setData(editor.getHTML())
  }

  const [ debounced ] = useDebounce(data, 15000)
  const [ tags, setTags ] = useState(state.tags)
  const [ newTag, setNewTag ] = useState('')

  useEffect(() => {

  }, [ debounced ])

  const editor = useEditor({
    editable: editMode,
    editorProps: {
      attributes: {
        class: s.editor
      }
    },
    extensions,
    content: state.content,
    onUpdate
  }, [ state.content ])

  useEffect(() => {
    editor?.setEditable(editMode)
  }, [ editor, editMode ])

  const resetTitleAction = useUnit(resetTitle)

  const reset = () => {
    resetTitleAction()
    setEditMode(false)
    setTags(state.tags)
    editor?.commands.setContent(state.content)
  }

  const { start: editAction, data: editData, pending: editPending } = useUnit(editArticleQuery)
  const { start: deleteAction, data: deleteData } = useUnit(deleteArticleQuery)

  const router = useRouter()

  useEffect(() => {
    editArticleQuery.reset()
    setEditMode(false)

    if (editData?.address && editData?.is_address_changed) {
      router.replace('/articles/' + editData?.address + '?salt=' + nanoid(4))
    }
  }, [ editData ])

  useEffect(() => {
    if (deleteData?.type === 'success') {
      deleteArticleQuery.reset()
      router.replace('/')
    }
  }, [ deleteData ])

  const title = useUnit($title)

  const edit = (publish: boolean = false) => {
    // setEditMode(false)
    editAction({
      article_id: state.id,
      content: data,
      title: title,
      publish: publish,
      tags: tags
    })
  }

  const openCancel = useConfirmModal({
    content: <p>Вы собираетесь выйти из режима редактирования. Все несохранённые изменения будут потеряны.</p>,
    onAccept: reset
  })

  const openDelete = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить статью? Восстановить её будет невозможно.</p>,
    onAccept: () => deleteAction(state.id)
  })

  const openSave = useConfirmModal({
    content: <p>Подтвердите, что хотите сохранить статью.</p>,
    onAccept: () => edit()
  })

  const openPublish = useConfirmModal({
    content: <p>Подтвердите, что хотите опубликовать статью, она станет доступна всем пользователям.</p>,
    onAccept: () => edit(true)
  })

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setTags([ ...tags, newTag.toLowerCase() ])
    setNewTag('')
  }

  return (
    <AnimatedDiv>
      <EditorContent editor={editor} />

      <Bubble editor={editor!} />

      <div className={s.tags}>
        {tags.map((tag: string) => (
          <p
            key={tag}
            onClick={() => editMode && setTags(tags.filter((t: string) => t !== tag))}
          >
            {tag}
          </p>
        ))}
        {editMode && (
          <Tip
            tooltipClassName={s.tip}
            content={<form onSubmit={onSubmit}>
              <Input
                disablePadding
                value={newTag}
                onChange={e => setNewTag(e.target.value)}
                placeholder="Введите название"
              />
            </form>}
          >
            {ref => <p ref={ref} className={s.add}>+</p>}
          </Tip>
        )}
      </div>

      <div className={s.actions}>
        {state.can_be_edited && !editMode && (
          <Button
            onClick={() => setEditMode(true)}
          >
            Редактировать
          </Button>
        )}

        {editMode && (
          <div className={s.editing}>
            <h3>Режим редактирования</h3>

            <p className={s.desc}>Вы в режиме редактирования статьи, поэтому можете поменять любое содержимое. Обратите
              внимание, что
              контент статьи должен соответствовать правилам размещения контента, иначе статья будет удалена, а вам
              будет запрещено писать в будущем.</p>

            <div className={s.editingActions}>
              {state.type.id === 0 && <Button
                loading={editPending}
                onClick={openPublish}
              >
                Опубликовать
              </Button>}
              <Button
                loading={editPending}
                onClick={openSave}
              >
                Сохранить
              </Button>
              <Button
                disabled={editPending}
                secondary
                errored
                onClick={openCancel}
              >
                Отменить
              </Button>
              <Button
                disabled={editPending}
                secondary
                errored
                className={s.delete}
                onClick={openDelete}
              >
                Удалить
              </Button>
            </div>
          </div>
        )}
      </div>
    </AnimatedDiv>
  )
}