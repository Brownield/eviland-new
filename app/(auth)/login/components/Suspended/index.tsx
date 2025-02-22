import { Button } from '@/app/_components/Button'

import { useUnit } from 'effector-react'
import { suspendQuery } from '@/app/(auth)/login/components/Suspended/model'

import s from './Suspended.module.css'

export const Suspended = ({ session, reset }: { session: any, reset: () => void }) => {

  const { pending, data, start: suspend } = useUnit(suspendQuery)

  return (
    <>
      <h1 className={s.title}>Аккаунт заморожен</h1>
      <p className={s.text}>Вы не сможете пользоваться аккаунтом, пока не выполните определённые действия</p>
      <p className={s.text}>Мы обнаружили подозрительную активность на аккаунте <b>{session.username}</b>. В качестве
        мер
        безопасности аккаунт был заморожен.</p>
      <p className={s.text}>Вы можете вернуть доступ к аккаунту, перейдя по ссылке из электронного письма.</p>

      <div className={s.actions}>
        <Button
          onClick={reset}
          secondary
          errored
        >Вернуться</Button>
        <Button
          onClick={() => suspend(session.username)}
          loading={pending}
          disabled={data}
        >Отправить письмо</Button>
      </div>
    </>
  )
}