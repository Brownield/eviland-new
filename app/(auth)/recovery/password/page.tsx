'use client'

import { $step } from './model'
import { Step1 } from './_components/Step1'
import { Step2 } from './_components/Step2'
import { Step3 } from './_components/Step3'
import { Success } from './_components/Success'
import { useUnit } from 'effector-react'

export default function PasswordRecovery() {

  const step = useUnit($step)

  return (
    <>
      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
      {step === 3 && <Step3 />}
      {step === 4 && <Success />}
    </>
  )
}