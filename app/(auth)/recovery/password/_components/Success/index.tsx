import s from './Success.module.css'
import { Button } from '@/app/_components/Button'

export const Success = () => {
  return (
    <>
      <h1>Ваш пароль изменён</h1>

      <p className={s.desc}>Прекрасно! Вы изменили пароль от аккаунта. Теперь вы можете войти в свой аккаунт используя
        логин и новый пароль.</p>

      <div className={s.actions}>
        <Button safe href="/login">Войти в аккаунт</Button>
      </div>
    </>
  )
}