'use client'

import { openGiftCodeModal } from '@/app/(common)/_modals/GiftCode/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Property } from '@/app/_components/Property'
import { useLoad } from '@/app/lib/hooks'
import { decl } from '@/app/lib/string/decl'
import { $common } from '@/app/model'
import { useUnit } from 'effector-react'
import Link from 'next/link'
import { AccountHeader } from './components/AccountHeader'
import { accountQuery } from './model'
import s from './page.module.css'

export default function MainAccountPage() {

  useLoad(accountQuery)

  const { session } = useUnit($common)
  const { data } = useUnit(accountQuery)

  const giftCode = useUnit(openGiftCodeModal)

  return (
    data && <AnimatedDiv>

      <AccountHeader />

      <div className={s.main}>
        <div className={s.content}>
          <h3>Финансы</h3>
          <div className={s.wrapperFinances}>
            <div className={s.currencyBlock}>
              <p>Ваши монеты</p>
              <h3>{session.coins}</h3>
            </div>
            <div className={s.currencyBlock}>
              <p>Баланс серверов</p>
              <h3>{data.coins}</h3>
            </div>
          </div>
          <h3>Основная информация</h3>
          <div>
            <Property
              title="День рождения"
              value={data.birthDate}
              condition={data.birthDate}
            />
            <Property
              title="Ваше имя"
              value={data.name}
              condition={data.name}
            />
            <Property
              title="Дата регистрации"
              value={data.registered}
            />
            <Property
              title="Роль"
              value={session.role.displayName}
            />
            <Property
              title="Наиграно времени"
              value={decl(' час', ' часа', ' часов', data.online)}
            />
          </div>
        </div>
        <div className={s.groups}>
          <h2 className={s.title}>Ваши привилегии</h2>
          <p>Список ваших привилегий <br /> на всём проекте</p>

          {/* <div className={s.groupsContainer}>
            {data.group.map((groups: any) => (
              <div key={groups.name} className={s.groupCard}>
                <h3>
                  {groups.name}

                  {groups.space_type === 1 ? (
                    ' проекта'
                  ) : groups.space_type === 2 ? (
                    ' на ' + groups.space_info.name
                  ) : (
                    ' на ' + groups.space_info.mod_pack.name + ' ' +groups.space_info.postfix
                  )}

                  {groups.extendIsReady ?
                    <div className={s.extendSale}><p>-{groups.extendSale} на продление</p></div> : null}
                </h3>
                <p>{groups.to ? <>Активно с {groups.from} по {groups.to}</> : 'Вечная привилегия'}</p>
                {groups.extendIsReady ?
                  <div className={s.extend} onClick={() => null}><p>Продлить</p>
                  </div> : null}
              </div>
            ))}
          </div> */}

          <div className={s.groupsLinks}>
            <Link href="/shop">Купить группу</Link>
            {data.access?.can_enter_gift_codes ?
              <p onClick={giftCode}>Ввести код</p> : null}
          </div>
        </div>
      </div>
    </AnimatedDiv>
  )
}