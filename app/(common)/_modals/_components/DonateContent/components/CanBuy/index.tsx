import s from './CanBuy.module.css'
import React from 'react'
import { Button } from '@/app/_components/Button'
import { decl } from '@/app/lib/string/decl'
import { useUnit } from 'effector-react'
import { payGroupModalQuery } from '@/app/(common)/_modals/Donate/model'

type CanBuyProps = {
  coins: number
  state: any
  openBalance: () => void
  onPay: () => void
}

export const CanBuy = ({ coins, state, openBalance, onPay }: CanBuyProps) => {

  const { pending } = useUnit(payGroupModalQuery)

  return (
    coins >= state.price ? <Button
      loading={pending}
      onClick={onPay}
      className={s.button}
    >Купить</Button> : (
      <>
        <p>Вам не хватает {decl('{} монеты', '{} монет', '{} монет', state.price - coins)} для
          покупки этой привилегии, вы можете пополнить баланс на недостающее количество монет</p>
        <p
          className={s.link}
          onClick={openBalance}
        >Купить {decl('{} монету', '{} монеты', '{} монет', state.price - coins)}
        </p>
      </>
    )
  )
}