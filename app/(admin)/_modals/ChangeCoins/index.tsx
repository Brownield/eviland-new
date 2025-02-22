'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  changeCoinsQuery,
  closeChangeCoinsModal,
  getCoinsModalQuery
} from '@/app/(admin)/_modals/ChangeCoins/model'

import s from './ChangeCoins.module.css'
import { Input } from '@/app/_components/Input'
import { Select } from '@/app/_components/Select'
import { Button } from '@/app/_components/Button'
import { useEffect, useState } from 'react'
import { useQueryError } from '@/app/lib/hooks'
import { clsx } from 'clsx'

export const ChangeCoins = () => {

  const userId = useUnit($isOpen)
  const close = useUnit(closeChangeCoinsModal)

  const { data, start: get } = useUnit(getCoinsModalQuery)

  const [ coins, setCoins ] = useState('')
  const [ type, setType ] = useState('5')

  useEffect(() => {
    if (data) setCoins(data.coins)
  }, [ data ])

  const { pending, start: change, data: changeData } = useUnit(changeCoinsQuery)
  const { isError, message } = useQueryError(changeCoinsQuery)

  return (
    <Modal queryPayload={userId} onOpenQuery={getCoinsModalQuery} isOpen={userId as boolean} onClose={close}>
      <h3>Управление балансом {data?.username}</h3>

      <p className={s.desc}>Вы можете изменить баланс пользователю, указав, сколько монет нужно добавить. Также можете
        указать новый баланс</p>

      <div className={s.coins}>
        <Input
          focusOnMount
          className={clsx(
            Number(coins) - data?.coins < 0 && s.downShift,
            Number(coins) - data?.coins > 0 && s.upShift
          )}
          disabled={pending}
          type="number"
          tooltip="Изменение монет"
          placeholder="Сколько монет добавить?"
          value={String((Number(coins) - data?.coins) !== 0 ? (Number(coins) - data?.coins) : '')}
          onChange={e => setCoins(data?.coins + Number(e.target.value))}
        />

        <Input
          disabled={pending}
          type="number"
          tooltip="Новый баланс"
          placeholder="Введите монеты"
          value={coins}
          onChange={e => setCoins(e.target.value)}
        />
      </div>

      <Select
        disabled={pending}
        options={[
          { name: 'Выдано администратором', value: '5' },
          { name: 'Восстановление баланса', value: '10' }
        ]}
        value={type}
        onChange={setType}
        tooltip="Укажите причину изменения баланса"
        placeholder="Способ изменения баланса"
      />

      <div className={s.actions}>
        {changeData && <p className={s.success}>Изменения сохранены</p>}
        {isError && <p className={s.error}>{message}</p>}
        <Button
          loading={pending}
          disabled={data?.coins === coins}
          className={s.button}
          onClick={() => change({ user_id: userId, coins: coins, type: type })}
        >Сохранить</Button>
      </div>
    </Modal>
  )
}