import { Input } from '@/app/_components/Input'
import Link from 'next/link'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'
import { useState } from 'react'
import { recoveryPasswordQuery } from '../../model'
import { useUnit } from 'effector-react'

import s from './Step1.module.css'
import { SafeLink } from '@/app/_components/SafeLink'
import { useQueryError } from '@/app/lib/hooks'

export const Step1 = () => {

  const [ email, setEmail ] = useState('')

  const { start: action, pending } = useUnit(recoveryPasswordQuery)
  const { message, isError } = useQueryError(recoveryPasswordQuery)

  return (
    <form onSubmit={e => e.preventDefault()}>
      <h1>Нам нужна почта</h1>

      <p className={s.desc}>Мы отправим на вашу почту код восстановления, после чего можно будет изменить пароль.</p>

      <Input
        disabled={pending}
        error={message}
        type="text"
        name="email"
        value={email}
        onChange={e => {
          setEmail(e.target.value)
          recoveryPasswordQuery.reset()
        }}
        autoComplete="email"
        placeholder="Введите Email, привязанный к аккаунту"
      />
      <p className={s.inc}>Нажмите <SafeLink className={s.link} href="/recovery/email">здесь</SafeLink>, если не помните
        свою
        почту.</p>

      <div className={s.actions}>
        <Button safe href="/recovery" secondary>Вернуться</Button>
        <Button
          disabled={!email || isError}
          onClick={() => action({ email: email })}
          loading={pending}
          className={s.button}
        >
          Далее <DownArrow />
        </Button>
      </div>
    </form>
  )
}