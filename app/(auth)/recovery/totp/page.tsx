import { Button } from '@/app/_components/Button'
import s from './page.module.css'

export default function TotpRecovery() {
  return (
    <>
      <h1>Придётся постараться</h1>

      <p className={s.desc}>Такие обращения могут быть решены только после обращения к Администрации проекта. Вы можете
        написать в наш <a href="https://eviland.ru" target="_Blank" rel="noreferrer">Discord</a> канал, мы быстро
        решим проблему. Обычно, мы отвечаем в течение нескольких минут.</p>

      <div className={s.actions}>
        <Button safe href="/recovery">Вернуться</Button>
      </div>
    </>
  )
}