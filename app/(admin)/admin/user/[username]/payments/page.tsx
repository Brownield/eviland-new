'use client'

import s from './page.module.css'
import { useEffect } from 'react'
import { Property } from '@/app/_components/Property'
import { decl } from '@/app/lib/string/decl'
import { Ruble } from '@/app/assets'
import { useUnit } from 'effector-react'
import { getPaymentsUserQuery } from '@/app/(admin)/admin/user/[username]/payments/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function PaymentsPage({ params }: { params: { username: string } }) {

  const { start: get, data } = useUnit(getPaymentsUserQuery)

  useEffect(() => {
    get(params.username)
  }, [ params ])

  return data && <AnimatedDiv>
    <div className={s.wrapperStats}>
      <div>
        <h3>Платёжная статистика</h3>
        <div>
          <Property
            title="Монет на балансе"
            value={data.coins}
          />
          <Property
            title="Суммарный баланс серверов"
            value={data.balance.common}
          />
          <Property
            title="Купил монет на сумму, руб"
            value={data.profit}
          />
          <Property
            title="Купил монет в общем"
            value={data.sum}
          />
          <Property
            title="Средний чек, руб"
            value={data.avg}
          />
          <Property
            title="Сумма максимального платежа, руб"
            value={data.max}
          />
          <Property
            title="Количество успешных платежей"
            value={data.successCount}
          />
        </div>
      </div>
      <div>
        <h3>Внутре-игровой баланс по серверам</h3>
        <div>
          {data.balance.servers.map((server: any) => (
            <Property
              key={server.id}
              title={server.name}
              value={server.amount}
            />
          ))}
        </div>
      </div>
    </div>
    <h3>Последние платежи</h3>
    <div className={s.shifts}>
      <div className={s.card}>
        <p>ID платежа</p>
        <p>Сумма</p>
        <p>Заработок</p>
        <p>Метод</p>
        <p>Время</p>
        <p>Пополнил</p>
      </div>
      {data.payments.map((payment: any) => (
        <div className={s.card} key={payment.id}>
          <p>#{payment.id}</p>
          <p>{decl('{} монета', '{} монеты', '{} монет', payment.sum)}</p>
          <p className={s.profit}><span>{payment.profit}</span> <Ruble /></p>
          <p>{payment.method}</p>
          <p>{payment.time}</p>
          <p>{payment.giver_id ?? 'Сам себе'}</p>
        </div>
      ))}
    </div>
    <h3 style={{ marginTop: '15px' }}>Последние изменения баланса</h3>
    <div className={s.shifts}>
      <div className={s.card}>
        <p>ID изменения</p>
        <p>Баланс до</p>
        <p>Изменение на</p>
        <p>Тип</p>
        <p>Айди интерактива</p>
        <p>Время</p>
      </div>
      {data.shifts.map((shift: any) => (
        <div className={s.card} key={shift.id}>
          <p>#{shift.id}</p>
          <p>{decl('{} монета', '{} монеты', '{} монет', shift.balance)}</p>
          <p>{decl('{} монета', '{} монеты', '{} монет', shift.shift)}</p>
          <p>{shift.type}</p>
          <p>{shift.interact}</p>
          <p>{shift.time}</p>
        </div>
      ))}
    </div>
  </AnimatedDiv>
}