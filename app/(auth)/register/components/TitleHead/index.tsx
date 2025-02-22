import s from './TitleHead.module.css'
import { SafeLink } from '@/app/_components/SafeLink'

interface TitleHeadProps {
  text: string
  subtext?: string
}

export const TitleHead = ({ text, subtext }: TitleHeadProps) => {
  return (
    <header>
      <h1 className={s.title}>{text}</h1>
      {subtext ? (
        <p className={s.subtext}>{subtext}</p>
      ) : (
        <p className={s.subtext}>Уже есть аккаунт? <SafeLink href="/login">Войти</SafeLink></p>
      )}
    </header>
  )
}