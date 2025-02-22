'use client'

import s from './ServerType.module.css'
import React from 'react'
import { Tip } from '@/app/_components/Tip'
import { Info } from '@/app/assets'

interface ServerTypeProps {
  type: any,
  setAllowClick?: (v: boolean) => void
}

export const ServerType = ({ type, setAllowClick }: ServerTypeProps) => {
  return (
    <Tip
      setAllowClick={setAllowClick}
      tooltipClassName={s.tip}
      content={<div>
        <h3 className={s.subtitle}>Сервер {type.title}</h3>
        <p>{type.description}</p>
      </div>}
      config={{ placement: 'top' }}
    >
      {ref => <div
        onMouseEnter={setAllowClick && (() => setAllowClick(false))}
        onMouseLeave={setAllowClick && (() => setAllowClick(true))}
        ref={ref}
        className={s.info}
      >
        <Info />
      </div>
      }
    </Tip>
  )
}