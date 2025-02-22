'use client'

import { useUnit } from 'effector-react'
import { $isOpen, closeUploadImageModal, uploadArticleImageQuery } from './model'
import { Modal } from '@/app/_components/Modal'
import { Dropzone } from '@/app/_components/Dropzone'

import s from './UploadImage.module.css'
import { useQueryError } from '@/app/lib/hooks'
import { useEffect } from 'react'

export const UploadImage = () => {

  const close = useUnit(closeUploadImageModal)

  const onClose = () => {
    close()
    uploadArticleImageQuery.reset()
  }

  const isOpen = useUnit($isOpen)

  const { start: upload, data } = useUnit(uploadArticleImageQuery)
  const { isError, message } = useQueryError(uploadArticleImageQuery)

  const onUpload = (file: any) => {
    let data = new FormData()
    data.append('file', file, file.name)

    upload(data)
  }

  useEffect(() => {
    if (data?.type === 'success') close()
  }, [data])

  return (
    <Modal width={450} height={300} isOpen={isOpen} onClose={onClose}>
      <h3>Загрузка изображения</h3>

      <Dropzone
        className={s.dropZone}
        texts={[
          'Отпустите файл сюда...',
          'Переместите картинку сюда или нажмите для выбора',
          'Выбран файл'
        ]}
        onChange={onUpload}
      />

      {isError && <p className={s.error}>{message}</p>}
    </Modal>
  )
}