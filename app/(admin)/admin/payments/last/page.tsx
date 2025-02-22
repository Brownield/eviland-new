'use client'

import { useUnit } from 'effector-react'
import { $list, getPaymentsLastQuery } from './model'
import { Avatar } from '@/app/_components/Avatar'
import Link from 'next/link'
import { decl } from '@/app/lib/string/decl'
import { Button } from '@/app/_components/Button'

import s from './page.module.css'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function PaymentsLastPage() {

  useLoad(getPaymentsLastQuery)

  const { start: get, data } = useUnit(getPaymentsLastQuery)

  const list = useUnit($list)

  return (
    <AnimatedDiv>
      <h3>Список последних платежей</h3>
      <div className={s.wrapper}>
        <div className={s.card}>
          <p>Игрок</p>
          <p>ID платежа</p>
          <p>Выручка</p>
          <p>Получено</p>
          <p>Метод</p>
          <p>Дата и время</p>
        </div>
        {list.map((payment: any) => (
          <div className={s.card} key={payment.id}>
            <div className={s.avatar}>
              <Avatar
                username={payment.username}
                size={30}
              />
              <Link className={s.username} href={'/admin/user/' + payment.username}>{payment.username}</Link>
            </div>
            <p>#{payment.id}</p>
            <p><span
              className={s.success}
            >{payment.profit.toLocaleString()}</span>{decl(' рубль', ' рубля', ' рублей', payment.profit)}</p>
            <p>{decl('{} монета', '{} монеты', '{} монет', payment.sum)}</p>
            <p>{payment.method}</p>
            <p>{payment.time}</p>
          </div>
        ))}
        {data?.limit !== list?.length && <Button
          className={s.button}
          secondary
          onClick={() => get(list?.length)}
        >
          Загрузить ещё
        </Button>}
      </div>
    </AnimatedDiv>
  )
}