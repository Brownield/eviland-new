import s from './CanExtra.module.css'
import { Property } from '@/app/_components/Property'
import { Button } from '@/app/_components/Button'
import { decl } from '@/app/lib/string/decl'
import { useUnit } from 'effector-react'
import { payGroupModalQuery } from '@/app/(common)/_modals/Donate/model'

type CanExtraProps = {
  coins: number
  state: any
  openBalance: () => void
  onPay: () => void
}

export const CanExtra = ({ coins, state, openBalance, onPay }: CanExtraProps) => {

  const { pending } = useUnit(payGroupModalQuery)

  return (
    <>
      <Property
        title="Цена докупки:"
        value={decl('{} монета', '{} монеты', '{} монет', state.extra.price)}
      />
      {coins >= state.extra.price ? <Button
        loading={pending}
        onClick={onPay}
        className={s.button}
      >Докупить</Button> : (
        <>
          <p className={s.desc}>У вас уже есть привилегия ниже на этом сервере, вы можете докупить эту</p>
          <p>Вам не хватает {decl('{} монеты', '{} монет', '{} монет', state.extra.price - coins)} для доплаты до этой
            привилегии, вы можете пополнить баланс на недостающее количество монет</p>
          <p
            className={s.link}
            onClick={openBalance}
          >Купить {decl('{} монету', '{} монеты', '{} монет', state.extra.price - coins)}
          </p>
        </>
      )}
    </>
  )
}