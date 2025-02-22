import { InputCode } from '@/app/_components/InputCode'
import { useUnit } from 'effector-react/compat'
import { loginQuery } from '@/app/(auth)/login/model'
import s from './page.module.css'
import { Button } from '@/app/_components/Button'
import { DownArrow } from '@/app/assets'
import { useQueryError } from '@/app/lib/hooks'

interface MainProps {
  code2fa: string,
  setCode2fa: (val: string) => void
  setNextStep: (val: boolean) => void
}

export const TOTPLogin = ({ code2fa, setCode2fa, setNextStep }: MainProps) => {

  const { pending } = useUnit(loginQuery)
  const { message } = useQueryError(loginQuery)

  const back = () => {
    loginQuery.reset()
    setCode2fa('')
    setNextStep(false)
  }

  return (
    <>
      <div>
        <h1>Код из Google Auth</h1>

        <p className={s.recovery}>У аккаунта включен 2FA</p>

        <InputCode
          className={s.code}
          tooltip="Код из приложения Google Auth"
          value={code2fa}
          error={message}
          loading={pending}
          onChange={setCode2fa}
          length={6}
        />

        <p className={s.inc}>Код обновляется часто. Если он не подошёл, попробуйте ввести его снова.</p>
      </div>

      <div className={s.actions}>
        <Button
          secondary
          onClick={back}
        >
          Назад
        </Button>

        <Button
          type="submit"
          disabled={code2fa.length !== 6}
          loading={pending}
          className={s.button}
        >
          Войти <DownArrow />
        </Button>
      </div>
    </>
  )
}