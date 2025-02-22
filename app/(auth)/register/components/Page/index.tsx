'use client'

import { useUnit } from 'effector-react'
import { $step } from '@/app/(auth)/register/model'
import { StepsLine } from '@/app/(auth)/register/components/StepsLine'
import s from './Page.module.css'
import { Logo } from '@/app/assets'
import { Step1 } from '@/app/(auth)/register/components/Step1'
import { Step2 } from '@/app/(auth)/register/components/Step2'
import { Step3 } from '@/app/(auth)/register/components/Step3'
import { Step4 } from '@/app/(auth)/register/components/Step4'
import { Step5 } from '@/app/(auth)/register/components/Step5'
import { Success } from '@/app/(auth)/register/components/Success'

export const Page = () => {

  const step = useUnit($step)

  return (
    <>
      <StepsLine value={step} />

      <div className={s.logo}>
        <Logo />
      </div>

      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
      {step === 3 && <Step3 />}
      {step === 4 && <Step4 />}
      {step === 5 && <Step5 />}
      {step === 6 && <Success />}
    </>
  )
}