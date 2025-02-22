import s from './Success.module.css'
import React from 'react'
import { Button } from '@/app/_components/Button'
import { decl } from '@/app/lib/string/decl'
import { Success as SuccessIcon } from '@/app/assets'

interface SuccessProps {
  state: {
    type: string,
    sum: number,
    are_gift: boolean
  },
  close: () => void
}

export const Success = ({ state, close }: SuccessProps) => {
  return (
    state.type === 'success' ? <div className={s.overlay}>
      <div className={s.wrapper}>
        <SuccessIcon />
        <h3>Благодарим за покупку</h3>

        {state.are_gift ? (
          <p>На аккаунт игрока уже
            начислено {decl(' монета', ' монеты', ' монет', state.sum)}.</p>
        ) : (
          <p>На ваш аккаунт уже
            начислено {decl(' монета', ' монеты', ' монет', state.sum)}. Приятной игры
            на
            наших серверах</p>
        )}

        <Button onClick={close} className={s.btn}>
          Отлично
        </Button>
      </div>
    </div> : null
  )
}