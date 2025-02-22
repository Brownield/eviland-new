import { ReactNode } from 'react'
import { SubTitle } from '@/app/(auth)/components/SubTitle'

export default function RecoveryLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SubTitle>elician recovery</SubTitle>

      {children}
    </>
  )
}