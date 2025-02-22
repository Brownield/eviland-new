'use client'

import { useParams, useRouter } from 'next/navigation'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'
import { useEffect } from 'react'
import { refTransferQuery } from '@/app/(auth)/ref/[code]/model'

export default function RefPage() {

  const { session } = useUnit($common)
  const { code } = useParams()

  const router = useRouter()

  const { start } = useUnit(refTransferQuery)

  useEffect(() => {
    if (!session && code) {
      localStorage.setItem('ref', String(code))
      start(String(code))
      router.replace('/register')
    } else {
      router.replace('/account')
    }
  }, [ session, code ])
}