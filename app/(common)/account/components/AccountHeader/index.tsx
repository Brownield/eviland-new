'use client'

import { useOnClickOutside } from '@/app/lib/hooks'
import { $common } from '@/app/model'
import { useUnit } from 'effector-react'
import Link from 'next/link'
import { createRef, useEffect, useState } from 'react'
import { accountQuery } from '../../model'
import s from './AccountHeader.module.css'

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
        style={{ backgroundImage: 'url(' + 'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + '&mode=1&size=150px)' }}
      />
      {/* <div className={s.user}>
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
      </div> */}
    </div>
  )
}