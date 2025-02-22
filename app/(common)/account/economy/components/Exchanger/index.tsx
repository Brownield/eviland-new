'use client'

import { decl } from '@/app/lib/string/decl'
import { Select } from '@/app/_components/Select'
import { Input } from '@/app/_components/Input'
import { Exchange } from '@/app/assets'
import { Button } from '@/app/_components/Button'

import s from './Exchanger.module.css'
import { useUnit } from 'effector-react'
import { economyQuery } from '@/app/(common)/account/economy/model'
import { ChangeEvent, useState } from 'react'
import { $common } from '@/app/model'
import { exchangeCoinsQuery } from '@/app/(common)/account/economy/components/Exchanger/model'
import { decision } from '@/app/lib/misc/decision'

export const Exchanger = () => {

  const { data } = useUnit(economyQuery)
  const { session } = useUnit($common)

  const [ server, setServer ] = useState(false)
  const [ coins, setCoins ] = useState<number | undefined>(undefined)
  const [ subCoins, setSubCoins ] = useState<number | undefined>(undefined)

  const changeCoins = (e: ChangeEvent<HTMLInputElement>) => {
    let amount = Number(e.target.value)
    if (decision(amount) > 2) amount = Number(Number(amount).toFixed(2))

    if (amount <= 0) {
      setCoins(undefined)
      setSubCoins(undefined)
      return
    }

    const max = session.coins

    if (amount <= session.coins) {
      setCoins(amount)
      setSubCoins(amount * data.course)
    } else {
      setCoins(max)
      setSubCoins(max * data.course)
    }
  }

  const changeSubCoins = (e: ChangeEvent<HTMLInputElement>) => {
    let amount = Number(e.target.value)
    if (decision(amount) > 0) amount = Number(Number(amount).toFixed(0))

    if (amount <= 0) {
      setCoins(undefined)
      setSubCoins(undefined)
      return
    }

    const max = session.coins * data.course

    if (amount <= max) {
      setCoins(amount / data.course)
      setSubCoins(amount)
    } else {
      setCoins(max / data.course)
      setSubCoins(max)
    }
  }

  const { pending } = useUnit(exchangeCoinsQuery)

  return (
    <div>
      <h3>Обмен монет</h3>
      <p className={s.desc}>Вы можете обменять свои монеты на сианы, по курсу 1 монета
        к {decl('{} сиане', '{} сианам', '{} сианам', data.course)}</p>
      <p className={s.balance}>У вас
        есть <span>{decl('{} монета', '{} монеты', '{} монет', session.coins)}</span></p>
      <div className={s.exchangerWrapper}>
        <Select
          disabled={pending}
          value={server}
          onChange={setServer}
          placeholder="Выберите сервер"
          options={data.balance.servers.map((server: any) => ({ name: server.name, value: server.id }))}
        />
        <div className={s.exchanger}>
          <Input
            disabled={pending}
            prefix="Монеты"
            value={coins}
            onChange={changeCoins}
            className={s.inp}
            min={1}
            max={session.coins}
            type="number"
            placeholder="Отдам"
          />
          <div className={s.icon}>
            <Exchange />
          </div>
          <Input
            disabled={pending}
            step={1}
            prefix="Сианы"
            value={subCoins}
            onChange={changeSubCoins}
            className={s.inp}
            min={1}
            max={session.coins * 100}
            type="number"
            placeholder="Получу"
          />
        </div>
        <Button
          loading={pending}
          onClick={() => exchangeCoinsQuery.start({ amount: coins, server_id: server })}
          disabled={!coins || !server}
          className={s.button}
        >
          Обменять
        </Button>
      </div>
    </div>
  )
}