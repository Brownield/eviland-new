import s from './SuccessPay.module.css'
import React from 'react'
import { Button } from '@/app/_components/Button'
import { Success } from '@/app/assets'

export const SuccessPay = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className={s.overlay}>
      <Success />
      <h2>Спасибо за покупку</h2>
      <p>Привилегия уже ждёт вас, приятной игры</p>
      <Button className={s.button} onClick={onClose}>Продолжить покупки</Button>
    </div>
  )
}