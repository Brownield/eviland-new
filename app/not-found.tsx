import s from './not-found.module.css'
import { Button } from '@/app/_components/Button'

export default function PageNotFound() {

  return (
    <div className={s.overlay}>
      <div className={s.wrapper}>

        <h1>Ничего не найдено</h1>

        <p>К сожалению, такой страницы не существует или она была перемещена по другому адресу. Вы можете перейти на
          главную и найти нужную информацию там.</p>

        <Button
          href="/"
        >
          На главную
        </Button>
      </div>
    </div>
  )
}