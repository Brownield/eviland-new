import { Button } from '@/app/_components/Button'

import s from './Success.module.css'
import { useUnit } from 'effector-react'
import { $state } from '@/app/(auth)/register/model'

export const Success = () => {

  const { username } = useUnit($state)

  return (
    <>
      <h1 className={s.title}>Назад пути нет :D</h1>
      <p className={s.subtext}>Поздравляем, <span>{username}</span>, вы успешно зарегистрировали аккаунт.</p>
      <div className={s.actions}>
        <Button href="/launcher" secondary>Скачать лаунчер</Button>
        <Button href="/account">Личный кабинет</Button>
      </div>
    </>
  )
}