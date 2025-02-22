import { Input } from '@/app/_components/Input'
import { TitleHead } from '@/app/(auth)/register/components/TitleHead'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'
import { useUnit } from 'effector-react'
import { $state, registerQuery, stepEvent } from '@/app/(auth)/register/model'

import s from './Step3.module.css'
import { FormEvent, useState } from 'react'
import { useQueryError } from '@/app/lib/hooks'

export const Step3 = () => {

  const setStep = useUnit(stepEvent)
  const { username: prestate } = useUnit($state)

  const { pending, start: register } = useUnit(registerQuery)
  const { message, isError } = useQueryError(registerQuery)

  const [ username, setUsername ] = useState(prestate ?? '')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    register({ step: 3, username: username })
  }

  return (
    <>
      <TitleHead text="Теперь вам нужен ник" />
      <form onSubmit={onSubmit}>
        <Input
          focusOnMount={true}
          disabled={pending}
          type="text"
          name="username"
          value={username}
          onChange={e => {
            setUsername(e.target.value)
            registerQuery.reset()
          }}
          spellCheck={false}
          autoComplete="off"
          placeholder="Придумайте уникальный ник"
          error={message}
          tooltip="Другие игроки уюзают вас по нику. Будьте внимательнее, ник нельзя будет изменить"
        />
        <div className={s.actions}>
          <Button
            secondary
            onClick={() => setStep(1)}
          >Назад</Button>
          <Button
            type="submit"
            disabled={!username || isError}
            loading={pending}
            className={s.next}
          >Далее <DownArrow /></Button>
        </div>
      </form>
    </>
  )
}