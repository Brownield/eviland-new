'use client'

import s from './StepsLine.module.css'
import { clsx } from 'clsx'

interface StepsLine {
  steps?: number
  value: number
}

export const StepsLine = ({ steps = 5, value }: StepsLine) => {
  return (
    <div className={s.steps}>
      {[ ...Array(steps) ].map((_, ix) => (
        <div
          key={ix}
          className={clsx(s.step, value === (ix + 1) && s.active)}
        />
      ))}
    </div>
  )
}