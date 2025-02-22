import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'
import { useState } from 'react'
import { useUnit } from 'effector-react'
import { $state, back, recoveryPasswordQuery } from '../../model'

import s from './Step3.module.css'
import { useQueryError } from '@/app/lib/hooks'

export const Step3 = () => {

  const { pending, start: action } = useUnit(recoveryPasswordQuery)
  const { message, isError } = useQueryError(recoveryPasswordQuery)

  const [ password, setPassword ] = useState('')
  const [ confirm, setConfirm ] = useState('')

  const { email, username } = useUnit($state)
  const backStep = useUnit(back)

  return (
    <>
      <h1>Привет, {username}!</h1>

      <p className={s.desc}>Теперь мы можем поменять пароль. Пароль должен содержать цифры и буквы всех регистров.</p>

      <div>
        <Input
          disabled={pending}
          name="password"
          value={password}
          error={message}
          onChange={e => {
            setPassword(e.target.value)
            recoveryPasswordQuery.reset()
          }}
          placeholder="Новый пароль"
          type="password"
          tooltip="Минимум 8 символов"
        />
        <Input
          disabled={pending}
          name="confirm"
          disablePasswordView={true}
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          placeholder="Введите ещё раз"
          type="password"
          tooltip="Подтвердите новый пароль"
        />
      </div>

      <div className={s.actions}>
        <Button
          onClick={backStep}
          disabled={pending}
          secondary
        >Назад</Button>
        <Button
          disabled={!confirm || !password || password !== confirm || isError}
          onClick={() => action({
            step: 3,
            email: email,
            password: password
          })}
          loading={pending}
          className={s.button}
        >
          Изменить <DownArrow />
        </Button>
      </div>
    </>
  )
}