'use client'

import { Success } from '@/app/assets'

import { useClient, useTimer } from '@/app/lib/hooks'
import { decl } from '@/app/lib/string/decl'
import s from './page.module.css'

export default function SuccessPayPage() {

  const isClient = useClient()
  const { timer } = useTimer(5, t => t < 1, () => isClient && window.close())

  return (
    <div className={s.wrapper}>
      <div className={s.block}>
        <Success />
        <h2>Спасибо за покупку</h2>
        <p>Окно автоматически закроется через {decl('{} секунду', '{} секунды', '{} секунд', timer)}</p>
        <p className={s.logo}>Eviland</p>
      </div>
    </div>
  )
}