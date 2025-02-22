'use client'

import s from './Transfer.module.css'
import { Select } from '@/app/_components/Select'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { clsx } from 'clsx'
import { decl } from '@/app/lib/string/decl'
import { useEffect, useState } from 'react'
import { decision } from '@/app/lib/misc/decision'
import { useConfirmModal } from '@/app/lib/hooks'
import { transferSubCoinsQuery } from '@/app/(common)/account/economy/components/Transfer/model'
import { useUnit } from 'effector-react'

export const Transfer = ({ state }: { state: any }) => {

  const [ servers, updateServers ] = useState(state.balance.servers)

  useEffect(() => updateServers(state.balance.servers), [ state ])

  const [ from, setFrom ] = useState(undefined)
  const [ to, setTo ] = useState(undefined)
  const [ sum, setSum ] = useState<undefined | number>(undefined)

  const { pending, data } = useUnit(transferSubCoinsQuery)

  const toList = servers.filter((s: any) => s.id !== from)

  const acceptedSum = Number(sum) * (1 - state.transfer.fee / 100)

  const getName = (id: any) => {
    if (!id) return
    return servers.filter((s: any) => s.id === id)[0].name
  }

  const getAmountByServer = (id: any) => {
    if (!id) return
    return servers.filter((s: any) => s.id === id)[0].amount
  }

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите перевести <br />
      <span>{decl('{} сиану', '{} сианы', '{} сиан', sum)}</span> с
      сервера <span>{getName(from)}</span> на сервер <span>{getName(to)}</span>? <br /><br />Обратите внимание, вы
      заплатите комиссию в размере <span>25%</span> от суммы и
      получите <span>{decl('{} сиану', '{} сианы', '{} сиан', acceptedSum)}</span></p>,
    onAccept: () => transferSubCoinsQuery.start({ from: from, to: to, sum: sum })
  })

  useEffect(() => {
    if (!pending && data) {
      setFrom(undefined)
      setTo(undefined)
      setSum(undefined)
    }
  }, [ data, pending ])

  const changeSum = (amount: number) => {
    if (decision(amount) > 2) amount = Number(Number(amount).toFixed(2))

    if (amount <= 0) {
      setSum(undefined)
      return
    }

    const max = getAmountByServer(from)

    if (amount <= max) {
      setSum(amount)
    } else {
      setSum(max)
    }
  }

  return (
    <div style={{ marginTop: '20px' }}>

      <h3>Перевод между серверами</h3>
      <p className={s.desc}>Вы можете перевести монеты с 1 сервера на другой, при этом заплатив
        комиссию {state.transfer.fee}%</p>

      <div className={s.exchangerWrapper}>
        <Select
          disabled={pending}
          onChange={val => {
            setFrom(val)
            setTo(undefined)
            setSum(undefined)
          }}
          value={from}
          prefix="С сервера"
          placeholder="Выберите"
          options={servers.map((server: any) => ({
            name: (
              <div className={clsx(s.server, server.id === from && s.active)}>
                <p>{server.name}</p>
                <span>{getAmountByServer(server.id)}</span>
              </div>
            ),
            value: server.id
          }))}
        />
        <Select
          disabled={pending || !from}
          onChange={setTo}
          value={to}
          prefix="На сервер"
          placeholder="Выберите"
          options={toList.length < 1 ? [ {
            name: <p className={s.error}>Вы не заходили на другие серверы</p>,
            value: false
          } ] : toList.map((server: any) => ({ name: server.name, value: server.id }))}
        />
        <Input
          value={sum}
          disabled={pending || !from || !to}
          onChange={e => changeSum(Number(e.target.value))}
          prefix="Количество сиан"
          type="number"
          placeholder="Введите сумму"
        />
        <Button
          loading={pending}
          onClick={open}
          disabled={!from || !to || !sum}
          className={s.button}
        >
          Перевести
        </Button>
      </div>
    </div>
  )
}