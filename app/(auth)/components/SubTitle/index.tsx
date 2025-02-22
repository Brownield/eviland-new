import s from './SubTitle.module.css'
import { ReactNode } from 'react'

export const SubTitle = ({ children }: { children: ReactNode }) => {
  return (
    <p className={s.upText}>{children}</p>
  )
}