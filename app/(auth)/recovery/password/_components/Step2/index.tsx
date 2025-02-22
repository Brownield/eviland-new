import s from './Step2.module.css'
import { InputCode } from '@/app/_components/InputCode'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $state, recoveryPasswordQuery, back } from '../../model'
import { useEffect, useState } from 'react'
import { useQueryError } from '@/app/lib/hooks'

export const Step2 = () => {

  const { start: action, pending } = useUnit(recoveryPasswordQuery)
  const { message, isError } = useQueryError(recoveryPasswordQuery)

  const { email } = useUnit($state)
  const backStep = useUnit(back)

  const [ code, setCode ] = useState('')

  useEffect(() => {
    if (code?.length === 6) action({
      email: email,
      code: code,
      step: 2
    })
  }, [ code ])

  return (
    <>
      <h1>Теперь нам нужен код</h1>

      <p className={s.desc}>После ввода кода подтверждения вы сможете изменить ваш пароль от аккаунта.</p>

      <InputCode
        error={message}
        loading={pending}
        tooltip={'Введите код, отправленный на ' + email}
        value={code}
        onChange={(code: string) => {
          setCode(code)
          recoveryPasswordQuery.reset()
        }}
        length={6}
      />

      <div className={s.actions}>
        <Button
          onClick={backStep}
          disabled={pending || isError}
        >Назад</Button>
      </div>
    </>
  )
}