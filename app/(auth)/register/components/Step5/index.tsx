import s from './Step5.module.css'
import { FormEvent } from 'react'
import { TitleHead } from '@/app/(auth)/register/components/TitleHead'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $state, registerQuery, stepEvent } from '@/app/(auth)/register/model'
import { useQueryError } from '@/app/lib/hooks'

export const Step5 = () => {

  const { pending, start: register } = useUnit(registerQuery)
  const { message, isError } = useQueryError(registerQuery)

  const { username, email, password } = useUnit($state)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    register({
      step: 5,
      ref: localStorage.getItem('ref'),
      email: email,
      username: username,
      password: password
    })
  }

  const setStep = useUnit(stepEvent)

  return (
    <>
      <TitleHead text="Почти готово!" />
      <form onSubmit={onSubmit}>
        <p className={s.text}>Завершив регистрацию, вы подтвердите полное согласие со всеми правилами проекта и
          обяжитесь их выполнять</p>

        {isError && <p className={s.error}>{message}</p>}

        <div className={s.actions}>
          <Button
            secondary
            onClick={() => setStep(4)}
          >Назад</Button>
          <Button
            disabled={isError}
            type="submit"
            className={s.next}
            loading={pending}
          >Завершить</Button>
        </div>
      </form>
    </>
  )
}