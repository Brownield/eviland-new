'use client'

import React, { useEffect } from 'react'
import { Menu } from '@/app/_components/Menu'

import s from './layout.module.css'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'
import { useRouter, useSearchParams } from 'next/navigation'
import { registerQuery } from '@/app/(auth)/register/model'
import { base64decode } from '@/app/lib/misc/base64decode'
import { useClient } from '@/app/lib/hooks'

export default function AuthLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  const { session } = useUnit($common)
  const { data } = useUnit(registerQuery)

  const router = useRouter()
  const isClient = useClient()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!isClient || !session || data) return

    const redirect = searchParams.get('redirect')

    if (redirect) {
      router.push(base64decode(redirect))
    } else {
      router.push('/account')
    }
  }, [ session, data, isClient, searchParams ])

  return (
    <div className={s.overlay}>
      <Menu />

      <div className={s.block}>
        {children}
      </div>
    </div>
  )
}