import s from './Step4.module.css'
import { FormEvent, useState } from 'react'
import { TitleHead } from '@/app/(auth)/register/components/TitleHead'
import { Input } from '@/app/_components/Input'
import { useUnit } from 'effector-react'
import { $state, registerQuery, stepEvent } from '@/app/(auth)/register/model'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'
import { useQueryError } from '@/app/lib/hooks'

export const Step4 = () => {

  const { password: prestate } = useUnit($state)
  const { pending, start: register } = useUnit(registerQuery)

  const [ password, setPassword ] = useState(prestate ?? '')
  const { message, isError } = useQueryError(registerQuery)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    register({
      step: 4,
      password: password
    })
  }

  const setStep = useUnit(stepEvent)

  return (
    <>
      <TitleHead text="Позаботимся о защите" />
      <form onSubmit={onSubmit}>
        <Input
          focusOnMount={true}
          disabled={pending}
          type="password"
          name="password"
          value={password}
          onChange={e => {
            setPassword(e.target.value)
            registerQuery.reset()
          }}
          placeholder="Придумайте надёжный пароль"
          error={message}
          autoComplete="new-password"
          tooltip="Пароль должен содержать буквы верхнего и нижнего регистров, цифры и быть не менее 8-ми символов"
        />
        <div className={s.actions}>
          <Button
            secondary
            onClick={() => setStep(3)}
          >Назад</Button>
          <Button
            type="submit"
            loading={pending}
            disabled={!password || isError}
            className={s.next}
          >Далее <DownArrow /></Button>
        </div>
      </form>
    </>
  )
}