import s from '@/app/(auth)/login/components/page.module.css'
import { FormEventHandler, ReactNode } from 'react'

interface FormProps {
  children: ReactNode,
  onSubmit: FormEventHandler<HTMLFormElement>
}

export const Form = ({ children, onSubmit }: FormProps) => {
  return (
    <form onSubmit={onSubmit} className={s.form}>
      {children}
    </form>
  )
}