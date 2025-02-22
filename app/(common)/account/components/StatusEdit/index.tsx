import s from './StatusEdit.module.css'
import React, { ChangeEvent, createRef, FormEvent, useEffect, useState } from 'react'
import { changeStatusQuery } from '@/app/(common)/account/model'

interface StatusEditProps {
  status: string
  setStatus: (s: string) => void
  close: () => void
  formRef: React.RefObject<HTMLFormElement>
}

export const StatusEdit = ({ formRef, status, setStatus, close }: StatusEditProps) => {

  const [ localStatus, setLocalStatus ] = useState(status ?? '')

  const editRef = createRef<HTMLInputElement>()

  useEffect(() => {
    if (!Boolean(localStatus)) {
      editRef.current?.focus()
    }
  }, [ editRef ])

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value
    if (value.length > 140) return
    setLocalStatus(value)
  }

  const onSubmit = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault()

    changeStatusQuery.start(localStatus)
    setStatus(localStatus)
    close()
  }

  return (
    <form onSubmit={onSubmit} className={s.statusEditWrapper} ref={formRef}>
      <input
        onChange={onChangeHandler}
        ref={editRef}
        placeholder="Расскажите, как настроение"
        value={localStatus}
      />
      <button type="submit" className={s.save}>Сохранить</button>
    </form>
  )
}