import { TitleHead } from '../TitleHead'
import { InputCode } from '@/app/_components/InputCode'
import { FormEvent, useEffect, useState } from 'react'
import { Button } from '@/app/_components/Button'
import { $state, registerQuery, stepEvent } from '../../model'
import { useUnit } from 'effector-react'

import s from './Step2.module.css'
import { DownArrow } from '@/app/assets'
import { useQueryError, useTimer } from '@/app/lib/hooks'

export const Step2 = () => {

  const [ code, setCode ] = useState('')
  const setStep = useUnit(stepEvent)

  const { pending, start: register } = useUnit(registerQuery)
  const { message, isError } = useQueryError(registerQuery)

  const { email } = useUnit($state)

  const onSubmit = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault()
    register({ step: 2, email: email, code: code })
  }

  useEffect(() => {
    if (code && code.length === 6) onSubmit()
  }, [ code ])

  const { timer, reset } = useTimer(120)

  const sendAgain = () => {
    register({
      email: email,
      is_resend: true
    })
    reset()
  }

  return (
    <>
      <TitleHead text="Подтвердите вашу почту" />
      <form onSubmit={onSubmit}>
        <InputCode
          disabled={pending}
          onChange={(code: string) => {
            registerQuery.reset()
            setCode(code)
          }}
          value={code}
          length={6}
          error={message}
          tooltip={<Repeat
            timer={timer}
            reset={sendAgain}
          />}
        />
        <div className={s.actions}>
          <Button
            secondary
            onClick={() => setStep(1)}
          >Назад</Button>
          <Button
            type="submit"
            loading={pending}
            className={s.nextButton}
            disabled={code.length !== 6 || isError}
          >Отправить <DownArrow /></Button>
        </div>
      </form>
    </>
  )
}

const Repeat = ({ reset, timer }: { reset: () => void, timer: number }) => {

  const minutes = Math.floor(timer / 60) + ':' + timer % 60

  return (
    <p>
      Проверьте почту, мы отправили письмо с кодом. Не забудьте проверить спам.
      {timer > 0 && (' Отправить повторно через ' + minutes)}
      {timer < 1 && (
        <span
          onClick={reset}
          className={s.repeat}
        >Отправить повторно</span>
      )}
    </p>
  )
}