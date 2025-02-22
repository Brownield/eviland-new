'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import { $isOpen, closeComplaintModal, complaintQuery } from '@/app/(common)/_modals/Complaint/model'
import { TextArea } from '@/app/_components/TextArea'
import { useCallback, useEffect, useState } from 'react'

import s from './Complaint.module.css'
import { Close, File } from '@/app/assets'
import { useDropzone } from 'react-dropzone'
import { Tip } from '@/app/_components/Tip'
import { nanoid } from 'nanoid'
import { Button } from '@/app/_components/Button'
import { useQueryError } from '@/app/lib/hooks'
import { Select } from '@/app/_components/Select'
import { $common } from '@/app/model'

type UploadedFile = {
  id: string,
  file: File,
  base64?: ArrayBuffer
}

export const Complaint = () => {

  const close = useUnit(closeComplaintModal)
  const isOpen = useUnit($isOpen)

  const [ details, setDetails ] = useState('')
  const [ files, setFiles ] = useState<UploadedFile[]>([])
  const { mod_packs } = useUnit($common)

  const [ mod_pack, set_mod_pack ] = useState()
  const [ server, set_server ] = useState()

  const { start: send, pending, data } = useUnit(complaintQuery)
  const { isError, message } = useQueryError(complaintQuery)

  useEffect(() => {
    if (isOpen) {
      complaintQuery.reset()
      setFiles([])
      setDetails('')
    }
  }, [ isOpen ])

  const onSubmit = () => {
    Promise.all(files.map(uFile => {
      return new Promise<UploadedFile>(resolve => {
        let reader = new FileReader()
        reader.readAsDataURL(uFile.file)
        reader.onloadend = function () {
          let f = uFile
          f.base64 = reader.result as ArrayBuffer
          resolve(f)
        }
      })
    })).then(files => send({
      username: isOpen,
      details: details,
      server_id: server,
      files: files.map((file: UploadedFile) => ({
        base64: file.base64,
        name: file.file.name
      }))
    }))
  }

  const onDrop = useCallback((file?: File[]) => {
    if (file) file.map(f => {
      let uploaded = {
        id: nanoid(8),
        file: f
      }

      setFiles(files => [ ...files, uploaded ])
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': [ '.png', '.gif', '.jpeg', '.jpg' ],
      'video/*': [ '.mp3', '.mp4', '.mpeg' ]
    },
    maxSize: 10_000_000,
    onDrop,
    maxFiles: 5,
    noClick: true
  })

  return (
    <Modal
      width={550}
      height={550}
      isOpen={isOpen as boolean}
      onClose={close}
    >
      <div className={s.wrapper} {...getRootProps()}>
        {isDragActive && <div className={s.draggable}>
          <h3>Отпустите файл сюда</h3>
          <File />
        </div>}

        {data && data?.type === 'success' && <div className={s.success}>
          <h3>Жалоба отправлена</h3>
          <p>Идентификатор: #{data.complaint_id}</p>

          <Button onClick={close}>
            Отлично
          </Button>
        </div>}

        <h3>Жалоба на игрока {isOpen}</h3>

        <p className={s.desc}>Мы свяжемся с вами при необходимости. Не стоит врать и писать жалобу из личной неприязни,
          тогда наказание может быть применено к вам.</p>

        <div className={s.server}>
          <Select
            disabled={pending}
            onChange={set_mod_pack}
            value={mod_pack}
            placeholder="Выберите сборку"
            options={mod_packs.list.map((mp: any) => ({
              name: mp.name + ' ' + mp.version,
              value: mp.id
            }))}
          />

          {mod_pack && <Select
            disabled={pending}
            onChange={set_server}
            value={server}
            placeholder="Выберите сервер"
            options={mod_packs.list.find(mp => mp.id === mod_pack)?.servers?.map((server: any) => ({
              name: mod_packs.list.find(mp => mp.id === mod_pack)?.name + ' ' + server.postfix,
              value: server.id
            }))}
          />}
        </div>

        <TextArea
          disabled={pending}
          className={s.area}
          placeholder="Опишите ситуацию. Чем подробнее описана проблема, тем больше вероятность, что жалоба будет принята."
          value={details}
          onChange={e => setDetails(e.target.value)}
        />

        <h3>Прикрепите подтверждения</h3>

        <p className={s.desc}>Не более 5и файлов, размер каждого не более 10МБ. Чтобы прикрепить файл, перетащите
          его в это окно или нажмите на кнопку ниже.</p>

        <div className={s.container}>
          {files.map((file: UploadedFile) => (
            <Tip
              key={file.id}
              content={file.file.name}
              config={{ placement: 'top', delayHide: 0, interactive: false }}
            >
              {ref => (
                <div onClick={() => setFiles(fs => fs.filter(f => f.id !== file.id))} className={s.card} ref={ref}>
                  <div className={s.delete}><Close /></div>
                  <File />
                </div>
              )}
            </Tip>
          ))}
          {files.length < 5 && <label className={s.card}>
            <p>+</p>
            <input disabled={pending} {...getInputProps()} />
          </label>}
        </div>

        <div className={s.actions}>
          {isError && <p className={s.error}>{message}</p>}
          <Button
            disabled={!server || !details}
            onClick={onSubmit}
            loading={pending}
          >
            Отправить
          </Button>
        </div>
      </div>
    </Modal>
  )
}