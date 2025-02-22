'use client'

import s from './page.module.css'
import { Preloader } from '@/app/_components/Preloader'
import { decl } from '@/app/lib/string/decl'
import { useUnit } from 'effector-react'
import { votingBuySaleQuery, votingShopQuery } from '@/app/(common)/account/voting/shop/model'
import { useConfirmModal, useLoad, useQueryError } from '@/app/lib/hooks'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function VotingShopPage() {

  useLoad(votingShopQuery)

  const { data } = useUnit(votingShopQuery)
  const { pending } = useUnit(votingBuySaleQuery)
  const { isError, message } = useQueryError(votingBuySaleQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите купить скидку? С вашего аккаунта будут списаны голоса.</p>,
    onAccept: votingBuySaleQuery.start
  })

  return (
    data && <AnimatedDiv>
      <h3>Скидки на пополнение</h3>

      <p className={s.desc}>Вы можете обменять ваши голоса на скидки пополнения баланса, в будущем будет доступен обмен
        на сианы.
        Скидка сразу появится в окне пополнения баланса, её можно будет применить на 1 платёж.</p>

      <p className={s.balance}>Ваш баланс: {decl('{} голос', '{} голоса', '{} голосов', data.balance)}</p>

      {!pending ? <div className={s.container}>
        <div onClick={() => open(50)} className={s.shopCard}>
          <h2>50%</h2>
          <p>Скидка при пополнении баланса</p>
          <p className={s.price}><span>800</span> голосов</p>
        </div>
        <div onClick={() => open(40)} className={s.shopCard}>
          <h2>40%</h2>
          <p>Скидка при пополнении баланса</p>
          <p className={s.price}><span>500</span> голосов</p>
        </div>
        <div onClick={() => open(30)} className={s.shopCard}>
          <h2>30%</h2>
          <p>Скидка при пополнении баланса</p>
          <p className={s.price}><span>350</span> голосов</p>
        </div>
        <div onClick={() => open(20)} className={s.shopCard}>
          <h2>20%</h2>
          <p>Скидка при пополнении баланса</p>
          <p className={s.price}><span>250</span> голосов</p>
        </div>
        <div onClick={() => open(10)} className={s.shopCard}>
          <h2>10%</h2>
          <p>Скидка при пополнении баланса</p>
          <p className={s.price}><span>150</span> голосов</p>
        </div>
      </div> : <Preloader />}
      {isError ? <p className={s.error}>{message}</p> : null}
    </AnimatedDiv>
  )
}