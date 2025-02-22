'use client'

import s from './Success.module.css'
import { Success as Icon } from '@/app/assets'
import { Button } from '@/app/_components/Button'

export const Success = ({ username, client, link }: { username: string, client: string, link: string }) => {
  return (
    <div className={s.container}>
      <Icon />
      <h3 className={s.title}>Успешная авторизация</h3>
      <p className={s.desc}>Вы успешно авторизовались в сервисе {client} через аккаунт {username}.</p>
      <p className={s.desc}>Ничего не произошло? <a href={link}>Нажмите здесь</a></p>
      <Button href="/account" className={s.btn}>Мой аккаунт</Button>
    </div>
  )
}