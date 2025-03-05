import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/Input'
import { DownArrow } from '@/app/assets'
import { FormEvent, useState } from 'react'

import { TitleHead } from '@/app/(auth)/register/components/TitleHead'
import { registerQuery } from '@/app/(auth)/register/model'
import { useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import s from './Step1.module.css'

export const Step1 = () => {

  const [ email, setEmail ] = useState('')
  const [ name, setName ] = useState('')
  const [ password, setPassword ] = useState('')
  const [ passwordConfirmation, setPasswordConfirmation ] = useState('')
  const { pending, start: register } = useUnit(registerQuery)
  const { message, isError } = useQueryError(registerQuery)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    register({ email: email })
  }

  return (
    <>
      <TitleHead text="Регистрация" />
      <TitleHead text='' subtext="Завершив регистрацию, вы подтвердите полное согласие со всеми правилами проекта и обяжитесь их выполнять" />
      <form onSubmit={onSubmit}>
        <Input
          focusOnMount={true}
          disabled={pending}
          type="text"
          name="name"
          value={email}
          onChange={e => {
            setName(e.target.value)
            registerQuery.reset()
          }}
          spellCheck={false}
          placeholder="Придумайте игровой никнейм"
          error={message}
        />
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
        />
        <Input
          focusOnMount={true}
          disabled={pending}
          type="password"
          name="password"
          value={email}
          onChange={e => {
            setPassword(e.target.value)
            registerQuery.reset()
          }}
          spellCheck={false}
          autoComplete="password"
          placeholder="Придумайте пароль"
          error={message}
        />
        <Input
          focusOnMount={true}
          disabled={pending}
          type="password"
          name="passwordConfirmation"
          value={email}
          onChange={e => {
            setPasswordConfirmation(e.target.value)
            registerQuery.reset()
          }}
          spellCheck={false}
          autoComplete="password"
          placeholder="Повторите пароль"
          error={message}
        />
        <div className={s.actions}>
          <Button
            type="submit"
            disabled={!email || !password || !name || !passwordConfirmation || isError}
            loading={pending}
            className={s.nextButton}
          > Зарегистрироваться  <DownArrow /></Button>
        </div>
      </form>
    </>
  )
}