'use client'

import s from './AccountHeader.module.css'
import { createRef, useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { accountQuery } from '../../model'
import { useOnClickOutside } from '@/app/lib/hooks'
import Link from 'next/link'
import { API_URL } from '@/app/lib/config'
import { StatusEdit } from '../StatusEdit'
import { $common } from '@/app/model'

export const AccountHeader = () => {

  const { session } = useUnit($common)
  const { data } = useUnit(accountQuery)

  const ref = createRef<HTMLFormElement>()

  const [ isOpenEditStatus, setOpenEditStatus ] = useState(false)
  const [ status, setStatus ] = useState(data.status)
  useOnClickOutside([ ref ], () => setOpenEditStatus(false), 'mouseup')

  useEffect(() => {
    setStatus(data.status)
  }, [ data.status ])

  return (
    <div className={s.header}>
      <Link
        href="/account/skin"
        className={s.head}
        style={{ backgroundImage: 'url(' + API_URL + 'user.skin?for=' + session.username + '&mode=1&size=150px)' }}
      />
      <div className={s.user}>
        <h1>{session.username}</h1>
        <div className={s.status}>
          <div className={s.circle} />
          {isOpenEditStatus ? <StatusEdit
            setStatus={setStatus}
            status={status}
            close={() => setOpenEditStatus(false)}
            formRef={ref}
          /> : !status ? <p
            className={s.selectStatus}
            onClick={() => setOpenEditStatus(true)}
          >Установить статус</p> : <p
            onClick={() => setOpenEditStatus(true)}
            className={s.statusText}
          >{status}</p>}
        </div>
      </div>
    </div>
  )
}