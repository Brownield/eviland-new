'use client'

import { useUnit } from 'effector-react'
import { commonQuery } from '@/app/model'
import { AbstractLoader } from '@/app/_components/AbstractLoader'

export const MainLoader = () => {

  const { pending } = useUnit(commonQuery)

  return <AbstractLoader pending={pending} />
}