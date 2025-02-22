import { ReactNode } from 'react'
import s from './wrapper.module.css'
import { PageWrapper } from '@/app/_components/PageWrapper'

export const Wrapper = ({ children }: { children: ReactNode }) => {
  return (
    <PageWrapper width={900}>
      <div className={s.overlay}>
        {children}
      </div>
    </PageWrapper>
  )
}