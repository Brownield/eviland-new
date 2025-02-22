'use client'

import { useState } from 'react'
import { clsx } from 'clsx'

import s from './FaqCard.module.css'

interface FaqCardProps {
  question: string
  answer: string
}

export const FaqCard = ({ question, answer }: FaqCardProps) => {

  const [ is_open, set_is_open ] = useState(false)

  return (
    <div className={s.faqCard}>

      <p className={clsx(s.question, is_open && s.opened)} onClick={() => set_is_open(!is_open)}>{question}</p>

      {is_open ? <p className={s.answer}>{answer}</p> : null}

    </div>
  )
}