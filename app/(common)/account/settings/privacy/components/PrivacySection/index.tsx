import s from './SettingSection.module.css'
import { clsx } from 'clsx'
import { ReactNode } from 'react'

interface PrivacySection {
  placeholder?: string
  sub?: string
  children?: ReactNode
}

export const PrivacySection = ({ placeholder, children, sub }: PrivacySection) => {
  return (
    <section className={clsx(s.section, sub && s.sub)}>
      <p>{placeholder}</p>
      <div>{children}</div>
    </section>
  )
}