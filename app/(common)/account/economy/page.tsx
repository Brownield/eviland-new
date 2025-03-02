'use client'

import { Property } from '@/app/_components/Property'
import { decl } from '@/app/lib/string/decl'
import { useUnit } from 'effector-react'
import { economyQuery } from '@/app/(common)/account/economy/model'

import s from './page.module.css'
import { Exchanger } from './components/Exchanger'
import { Transfer } from '@/app/(common)/account/economy/components/Transfer'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function EconomyPage() {

  useLoad(economyQuery)

  const { data } = useUnit(economyQuery)

  return (
    data && <AnimatedDiv>
      <h3>Баланс на серверах</h3>
      <p className={s.desc}>Вы можете смотреть баланс каждого сервера, на который когда-либо заходили</p>
      <div className={s.wrapper}>
        {data.balance.servers.map((server: any) => <Property
          key={server.id}
          title={server.name}
          value={decl('{} монета', '{} монеты', '{} монет', server.amount)}
        />)}
        <Property
          title="Общий баланс:"
          value={decl('{} монета', '{} монеты', '{} монет', data.balance.common)}
        />
      </div>

      <Exchanger />
      <Transfer state={data} />
    </AnimatedDiv>
  )
}