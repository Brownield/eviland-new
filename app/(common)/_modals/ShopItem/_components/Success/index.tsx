import s from './Success.module.css'
import { Success as SuccessIcon } from '@/app/assets'
import React from 'react'
import { Button } from '@/app/_components/Button'
import { payMethodText } from '@/app/lib/string/payMethodText'

interface SuccessProps {
  close: any
  state: any
}

export const Success = ({ close, state }: SuccessProps) => {
  return (
    <div className={s.overlay}>
      <div className={s.wrapperSuccess}>
        <SuccessIcon />
        <h3>Благодарим за покупку</h3>
        <p>{state.message}. Ваш баланс {payMethodText(state.balance, state.method, true)}. Нажмите «i» в игре, чтобы
          забрать предмет</p>
        <Button onClick={close}>Отлично</Button>
      </div>
    </div>
  )
}