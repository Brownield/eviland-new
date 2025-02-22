import React, { useState } from 'react'
import { useUnit } from 'effector-react'
import { payItemQuery, shopItemModalQuery } from '@/app/(common)/_modals/ShopItem/model'
import { clsx } from 'clsx'

import s from './Content.module.css'
import { payMethodText } from '@/app/lib/string/payMethodText'
import { Button } from '@/app/_components/Button'
import { Range } from '@/app/_components/Range'
import Link from 'next/link'
import { Header } from '../Header'

export const Content = ({ close }: { close: any }) => {

  const { data } = useUnit(shopItemModalQuery)
  const { start: pay, pending } = useUnit(payItemQuery)

  const [ type, setType ] = useState((
    data.scheme[1] ? 1 :
      data.scheme[2] ? 2 : 3
  ))
  const [ stack, setStack ] = useState(1)

  const fixed = (type: number, num: number) => {
    if (type === 1) return Number(num.toFixed(2))
    return Number(num.toFixed(0))
  }

  return (
    <div className={s.overlay}>
      <div className={s.info}>
        <h3 className={s.title}>Основная информация</h3>
        <div className={s.wrapperInfo}>
          <div>
            <Header
              name={data.name}
              id={data.id}
            />
          </div>
          <div>
            <p className={s.listItem}>Название: <span>{data.name}</span></p>
            <p className={s.listItem}>На сервер: <span>
              <Link
                className={s.link}
                onClick={close}
                href={'/mod-packs/' + data.mod_pack.name}
              >
                {data.mod_pack.name} {data.server.postfix}
              </Link>
            </span>
            </p>
            <p className={s.listItem}>Из мода: <span>
              <Link
                className={s.link}
                onClick={close}
                href={'/shop/' + data.mod_pack.name}
              >
                {data.mod.name}
              </Link>
            </span>
            </p>
          </div>
        </div>
        <h3 className={s.subTitle}>Информация</h3>
        <p className={s.desc}>Выберите, за какую валюту хотите купить «{data.name}», затем выберите
          желаемое количество предмета (если доступно), а после, по желанию, добавьте платные
          опции, которые улучшат предмет. Чтобы забрать предмет в игре, нажмите «i»</p>

        {data.notes && <>
          <h3 className={s.subTitle}>Примечания</h3>
          <p>{data.notes}</p>
        </>}
      </div>
      <div className={s.options}>
        <div>
          <h3 className={s.title}>Опции покупки</h3>
          <div className={s.selectBuyType}>
            {data.scheme[1] &&
              <p
                className={clsx(type === 1 && s.active)}
                onClick={() => setType(1)}
              >
                Монеты
              </p>}
            {data.scheme[2] &&
              <p
                className={clsx(type === 2 && s.active)}
                onClick={() => setType(2)}
              >
                Сианы
              </p>}
            {data.scheme[3] &&
              <p
                className={clsx(type === 3 && s.active)}
                onClick={() => setType(3)}
              >
                Голоса
              </p>}
          </div>
          {data.stack_size > 1 && <div>
            <Range
              min={1}
              max={data.stack_size}
              step={1}
              value={stack}
              onChange={e => setStack(e.target.value)}
              placeholder="Выберите количество"
            />
          </div>}
          <h3 className={s.subTitle}>Дополнительно</h3>
          <p>Дополнительных опций пока что нет.</p>

        </div>
        <div className={s.price}>
          <div>
            <p className={s.topEffect}>Конечная стоимость
              - {fixed(type, data.scheme[type].price * stack)} {payMethodText(data.scheme[type].price * stack, type)}</p>
            <p>У вас есть
              - {data.scheme[type].balance}</p>
          </div>
          <div>
            {data.scheme[type].balance >= fixed(type, data.scheme[type].price * stack) ? <div>
              <Button
                loading={pending}
                onClick={() => pay({
                  item_assoc_id: data.id,
                  server_id: data.server.id,
                  stack: stack,
                  type: type
                })}
              >
                Оплатить {fixed(type, data.scheme[type].price * stack)} {payMethodText(data.scheme[type].price * stack, type)}
              </Button>
            </div> : <p>Недостаточно средств</p>}
          </div>
        </div>
      </div>
    </div>
  )
} 