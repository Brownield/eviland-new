import { DownArrow } from '@/app/assets'

import s from './page.module.css'
import { SafeLink } from '@/app/_components/SafeLink'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Восстановление аккаунта'
}

export default function RecoveryPage() {
  return (
    <>
      <h1>Попробуем помочь</h1>

      <p className={s.desc}>Расскажи, с чем у тебя возникли проблемы. Мы попробуем подобрать варианты решения.</p>
      <div className={s.container}>
        <SafeLink href="/recovery/password" className={s.item}>
          <p>Не помню пароль от аккаунта</p>
          <DownArrow />
        </SafeLink>
        <SafeLink href="/recovery/email" className={s.item}>
          <p>Не помню почту от аккаунта</p>
          <DownArrow />
        </SafeLink>
        <SafeLink href="/recovery/totp" className={s.item}>
          <p>У меня нет доступа к 2FA приложению</p>
          <DownArrow />
        </SafeLink>
      </div>
    </>
  )
}