'use client'

import { BubbleMenu, Editor, FloatingMenu } from '@tiptap/react'

import s from './Bubble.module.css'
import {
  Blockquote,
  Bold,
  BulletList,
  ClearMarks,
  ClearNodes,
  Code,
  CodeBlock,
  HorizontalRule,
  Image,
  Italic,
  OrderedList,
  Redo,
  Strike,
  Underline,
  Undo,
  Wrap
} from '@/app/assets/svg/editor'
import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import { openUploadImageModal, uploadArticleImageQuery } from '@/app/(common)/_modals/UploadImage/model'
import { useEffect } from 'react'

export const Bubble = ({ editor }: { editor: Editor }) => {

  const openUpload = useUnit(openUploadImageModal)
  const { data } = useUnit(uploadArticleImageQuery)

  useEffect(() => {
    if (data?.type === 'success') {
      editor.chain().focus().setImage({ src: data.picture.link }).run()
    }
  }, [ data ])

  if (!editor) return null

  return (
    <>
      <FloatingMenu
        editor={editor!}
        tippyOptions={{
          maxWidth: '400px'
        }}
        className={s.floating}
      >
        <div className={s.overlay}>
          <button
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={clsx(editor.isActive('paragraph') && s.active)}
          >
            <p>Текст</p>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={clsx(editor.isActive('heading', { level: 2 }) && s.active)}
          >
            <p>Заголовок</p>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={clsx(editor.isActive('heading', { level: 3 }) && s.active)}
          >
            <p>Подзаголовок</p>
          </button>
          <button onClick={openUpload}><Image /></button>
          <button onClick={() => editor.chain().focus().setHorizontalRule().run()}>
            <HorizontalRule />
          </button>
        </div>
      </FloatingMenu>
      <BubbleMenu editor={editor}>
        <div className={s.overlay}>
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleBold()
                .run()
            }
            className={clsx(editor.isActive('bold') && s.active)}
          ><Bold /></button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleItalic()
                .run()
            }
            className={clsx(editor.isActive('italic') && s.active)}
          ><Italic /></button>
          <button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleStrike()
                .run()
            }
            className={clsx(editor.isActive('strike') && s.active)}
          ><Strike /></button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleUnderline()
                .run()
            }
            className={clsx(editor.isActive('underline') && s.active)}
          ><Underline /></button>
          <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .toggleCode()
                .run()
            }
            className={clsx(editor.isActive('code') && s.active)}
          ><Code /></button>
          <button onClick={() => editor.chain().focus().unsetAllMarks().run()}>
            <ClearMarks />
          </button>
          <button onClick={() => editor.chain().focus().clearNodes().run()}>
            <ClearNodes />
          </button>
          <button
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={clsx(editor.isActive('paragraph') && s.active)}
          >
            <p>Текст</p>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={clsx(editor.isActive('heading', { level: 2 }) && s.active)}
          >
            <p>Заголовок</p>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={clsx(editor.isActive('heading', { level: 3 }) && s.active)}
          >
            <p>Подзаголовок</p>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={clsx(editor.isActive('bulletList') && s.active)}
          >
            <BulletList />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={clsx(editor.isActive('orderedList') && s.active)}
          >
            <OrderedList />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={clsx(editor.isActive('codeBlock') && s.active)}
          >
            <CodeBlock />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={clsx(editor.isActive('blockquote') && s.active)}
          >
            <Blockquote />
          </button>
          <button onClick={() => editor.chain().focus().setHorizontalRule().run()}>
            <HorizontalRule />
          </button>
          <button onClick={() => editor.chain().focus().setHardBreak().run()}><Wrap /></button>
          <button
            onClick={() => editor.chain().focus().undo().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .undo()
                .run()
            }
          ><Undo /></button>
          <button
            onClick={() => editor.chain().focus().redo().run()}
            disabled={
              !editor.can()
                .chain()
                .focus()
                .redo()
                .run()
            }
          ><Redo /></button>
          <button onClick={openUpload}><Image /></button>
        </div>
      </BubbleMenu>
    </>
  )
}