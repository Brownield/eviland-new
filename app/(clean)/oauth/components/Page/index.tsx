'use client'

import s from '@/app/(clean)/oauth/page.module.css'
import { Avatar } from '@/app/_components/Avatar'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $common, logout } from '@/app/model'
import { acceptOAuthQuery, getOAuthQuery } from '@/app/(clean)/oauth/model'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export const Page = () => {

  const { session } = useUnit($common)

  const searchParams = useSearchParams()
  const { start: acceptAction, pending } = useUnit(acceptOAuthQuery)

  const accept = () => acceptAction({
    client_id: searchParams.get('client_id'),
    response_type: searchParams.get('response_type'),
    redirect_uri: searchParams.get('redirect_uri'),
    code_challenge: searchParams.get('code_challenge'),
    code_challenge_method: searchParams.get('code_challenge_method'),
    state: searchParams.get('state'),
    scope: searchParams.get('scope')
  })

  const logoutAction = useUnit(logout)
  const { data, start: get } = useUnit(getOAuthQuery)

  useEffect(() => {
    const client_id = searchParams.get('client_id')
    if (session && client_id) get(client_id)
  }, [ session ])

  useEffect(() => {
    acceptOAuthQuery.$data.watch((state) => {
      if (state?.redirect) window.open(state?.redirect, '_self')
    })
  }, [])

  return (
    data && session && <div className={s.container}>
      <div className={s.avatars}>
        <div className={s.icon}>
          <Avatar className={s.avatar} username={session.username} size={110} />
          <h3 className={s.name}>Хотите войти как {session.username}?</h3>
        </div>
      </div>
      <div className={s.content}>
        <p><span>{data.name}</span> запрашивает разрешение на доступ к вашему
          аккаунту.</p>
        <p>Приложение <span>{data.name}</span> доверенное и
          является частью экосистемы проекта, вы можете не волноваться о сохранности ваших данных.</p>

        <div className={s.actions}>
          <Button onClick={logoutAction} secondary errored>
            Нет, выйти
          </Button>

          <Button loading={pending} onClick={accept}>
            Да, продолжить
          </Button>
        </div>
      </div>
    </div>
  )
}