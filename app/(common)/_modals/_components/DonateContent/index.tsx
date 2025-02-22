'use client'

import { useUnit } from 'effector-react'
import { donateModalQuery, payGroupModalQuery } from '@/app/(common)/_modals/Donate/model'
import { Property } from '@/app/_components/Property'
import { YouHaveAllRights } from '@/app/(common)/_modals/_components/DonateContent/components/YouHaveAllRights'
import { CanExtra } from '@/app/(common)/_modals/_components/DonateContent/components/CanExtra'
import { CanBuy } from '@/app/(common)/_modals/_components/DonateContent/components/CanBuy'
import { MyDonate } from '@/app/(common)/_modals/_components/DonateContent/components/MyDonate'
import React from 'react'
import { DonateRight } from '@/app/_components/DonateRight'

import s from './DonateContent.module.css'
import { Avatar } from '@/app/_components/Avatar'
import { decl } from '@/app/lib/string/decl'
import { $common } from '@/app/model'
import { openReplenishmentModal } from '@/app/(common)/_modals/Replenishment/model'
import { SuccessPay } from '@/app/(common)/_modals/_components/DonateContent/components/SuccessPay'
import { useQueryError } from '@/app/lib/hooks'

export const DonateContent = ({ onClose }: { onClose: () => void }) => {

  const addCoins = useUnit(openReplenishmentModal)

  const { data } = useUnit(donateModalQuery)
  const { start: pay, data: dataPay } = useUnit(payGroupModalQuery)
  const { isError, message } = useQueryError(payGroupModalQuery)

  const onPay = () => pay({ group_id: data.list.id, server_id: data.list.server.id })

  const { session } = useUnit($common)

  if (dataPay && dataPay.type === 'success') return <SuccessPay onClose={onClose} />

  return (
    <div className={s.mainWrapper}>
      <div className={s.info}>
        <div className={s.backSteps}>
        </div>
        <h3>Покупка {data.list.name} на {data.list.mod_pack.name} {data.list.server.postfix}</h3>
        <Property
          title="Привилегия:"
          value={data.list.name}
        />
        <Property
          title="Ваш баланс:"
          value={decl('{} монета', '{} монеты', '{} монет', session.coins)}
        />
        <Property
          title="Цена привилегии:"
          value={data.list.price + ' в месяц'}
        />
        <Property
          title="Аккаунт для покупки:"
          value={<Avatar isNickname={true} username={session.username} />}
        />
        {data.list.isHavingDep ? (
          <YouHaveAllRights />
        ) : (!data.list.isHave ? (
          data.list.extra ?
            <CanExtra
              onPay={onPay}
              coins={session.coins}
              state={data.list}
              openBalance={addCoins}
            /> :
            <CanBuy
              onPay={onPay}
              coins={session.coins}
              state={data.list}
              openBalance={addCoins}
            />
        ) : (
          <MyDonate />
        ))}
        {isError && <p className={s.error}>{message}</p>}
      </div>
      <div className={s.rights}>
        <h3 className={s.titleRights}>Права привилегии</h3>
        <div className={s.rightsWrapper}>
          {data.list.rights.map((right: any) => (
            <DonateRight
              key={right.id}
              title={right.desc}
            />
          ))}
        </div>
      </div>
    </div>
  )
}