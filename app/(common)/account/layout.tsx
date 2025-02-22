'use client'

import React, { useEffect } from 'react'
import { AccountTemplateMenu } from './components/LeftMenu'
import { PageWrapper } from '@/app/_components/PageWrapper'

import s from './layout.module.css'
import { useUnit } from 'effector-react'
import { $common, commonQuery } from '@/app/model'
import { useRouter } from 'next/navigation'
import SafeHydrate from '@/app/_components/SafeHydrate'

export default function AccountLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  const { session } = useUnit($common)
  const { pending } = useUnit(commonQuery)

  const router = useRouter()

  useEffect(() => {
    if (!pending && !session) router.push('/')
  }, [ pending, session ])

  return (
    <SafeHydrate>
      {session && <PageWrapper className={s.overlay}>
        <div className={s.wrapper}>
          <AccountTemplateMenu />
          <div className={s.content}>
            {children}
          </div>
        </div>
      </PageWrapper>}
    </SafeHydrate>
  )
}