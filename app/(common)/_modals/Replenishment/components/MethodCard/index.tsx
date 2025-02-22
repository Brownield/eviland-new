'use client'

import { clsx } from 'clsx'
import s from './Method.module.css'
import { Tip } from '@/app/_components/Tip'

interface IMethod {
  id: number
  description: string
  fee: string
  icon: string
}

export const MethodCard = ({ st, method, setMethod }: {
  st: IMethod,
  method: number,
  setMethod: (id: number) => void
}) => {
  return (
    <Tip
      content={(
        <>
          <p>{st.description}</p>
          <p>Комиссия: {st.fee}%</p>
        </>
      )}
      config={{ placement: 'top' }}
    >
      {ref => (
        <div
          ref={ref}
          className={clsx(s.method, st.id === method && s.active)}
          onClick={() => setMethod(st.id)}
        >
          <img src={st.icon} alt={st.description} />
          <img src={st.icon} alt={st.description} />
        </div>
      )}
    </Tip>
  )
}