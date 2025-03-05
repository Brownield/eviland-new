'use client'

import { Step1 } from '@/app/(auth)/register/components/Step1'
import { Success } from '@/app/(auth)/register/components/Success'
import { $step } from '@/app/(auth)/register/model'
import { Logo } from '@/app/assets'
import { useUnit } from 'effector-react'
import s from './Page.module.css'

export const Page = () => {

  const step = useUnit($step)

  return (
    <>

      <div className={s.logo}>
        <Logo />
      </div>

      {step === 1 && <Step1 />}
      {step === 6 && <Success />}
    </>
  )
}