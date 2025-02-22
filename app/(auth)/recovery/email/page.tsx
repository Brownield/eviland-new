import s from './page.module.css'
import { Button } from '@/app/_components/Button'

export default function EmailRecovery() {
  return (
    <>
      <h1>Упс... Дальше некуда</h1>

      <p className={s.desc}>К сожалению, автоматически такую ситуацию мы пока что решить не можем. Вы можете написать в
        наш <a href="https://eviland.ru" target="_Blank" rel="noreferrer">Discord</a> канал, мы быстро решим
        проблему. Обычно, мы отвечаем в течение нескольких минут.</p>

      <p className={s.desc}>Обратите внимание, если вы играли у нас до 1 Февраля 2024, регистрацию необходимо будет
        пройти заново. Мы сожалеем, что так получилось, но аккаунт вернуть невозможно.</p>

      <div className={s.actions}>
        <Button
          safe
          href={'/recovery'}
        >Вернуться</Button>
      </div>
    </>
  )
}