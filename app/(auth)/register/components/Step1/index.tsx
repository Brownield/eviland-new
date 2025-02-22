import { Input } from '@/app/_components/Input'
import { FormEvent, useState } from 'react'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'

import s from './Step1.module.css'
import { useUnit } from 'effector-react'
import { registerQuery } from '@/app/(auth)/register/model'
import { TitleHead } from '@/app/(auth)/register/components/TitleHead'
import { useQueryError } from '@/app/lib/hooks'

export const Step1 = () => {

  const [ email, setEmail ] = useState('')
  const { pending, start: register } = useUnit(registerQuery)
  const { message, isError } = useQueryError(registerQuery)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    register({ email: email })
  }

  return (
    <>
      <TitleHead text="Начни играть за 5 шагов" />
      <form onSubmit={onSubmit}>
        <Input
          focusOnMount={true}
          disabled={pending}
          type="text"
          name="email"
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            registerQuery.reset()
          }}
          spellCheck={false}
          autoComplete="email"
          placeholder="Ваша электронная почта"
          error={message}
          tooltip="После, потребуется подтвердить почту, введя код из письма"
        />
        <div className={s.actions}>
          <Button
            type="submit"
            disabled={!email || isError}
            loading={pending}
            className={s.nextButton}
          >Далее <DownArrow /></Button>
        </div>
      </form>
    </>
  )
}