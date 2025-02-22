'use client'

import s from './page.module.css'

import { useEffect } from 'react'
import { useUnit } from 'effector-react'
import { useConfirmModal } from '@/app/lib/hooks'
import { Trash } from '@/app/assets'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { deleteSessionQuery, getSessionUserQuery } from '@/app/(admin)/admin/user/[username]/sessions/model'

export default function SessionsPage({ params }: { params: { username: string } }) {

  const { start: get, data } = useUnit(getSessionUserQuery)

  useEffect(() => {
    get(params.username)
  }, [ params ])

  return (
    data && <AnimatedDiv className={s.overlay}>
      <div className={s.wrapper}>
        <h3>Сессии сайта</h3>
        {data.web.map((session: any) => <CardSession key={session.id} session={session} />)}
      </div>
      <div className={s.wrapper}>
        <h3>Сессии лаунчера</h3>
        {data.launcher.map((session: any) => <CardSession key={session.id} session={session} />)}
      </div>
    </AnimatedDiv>
  )
}

const CardSession = ({ session }: { session: any }) => {

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить сессию? <br /><br />У пользователя выйдет из аккаунта сразу же, даже если
      он в сети</p>,
    onAccept: id => deleteSessionQuery.start(id)
  })

  return (
    <div className={s.session}>
      <div>
        {session.type === 1 ? <h3>{session.system}, {session.browser}</h3> :
          <h3>Лаунчер {session.system === 'dev' ? 'Dev' : ''}</h3>}
        <p>IP сессии: {session.ip}</p>
        <p>Создано: {session.created}</p>
        <p>Активность: {session.active}</p>
        {session.type === 1 ? <p>Находится на: {session.location}</p> : null}
        {session.online ? <p className={s.online}>В сети прямо сейчас</p> : null}
      </div>
      <div onClick={() => open(session.id)} className={s.icon}>
        <Trash />
      </div>
    </div>
  )
}