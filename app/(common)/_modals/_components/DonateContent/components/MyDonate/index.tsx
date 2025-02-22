import s from './MyDonate.module.css'
import React from 'react'
import { Tick } from '@/app/assets'

export const MyDonate = () => {
  return (
    <div className={s.overlay}>
      <Tick />
      <p>Ваша привилегия</p>
    </div>
  )
}