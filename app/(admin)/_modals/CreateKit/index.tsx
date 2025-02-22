'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import { $isOpen, closeCreateKitModal, createKitQuery, StateKitModal } from '@/app/(admin)/_modals/CreateKit/model'
import { Input } from '@/app/_components/Input'
import { useEffect, useState } from 'react'

import s from './CreateKit.module.css'
import { Button } from '@/app/_components/Button'
import { useQueryError } from '@/app/lib/hooks'

export const CreateKit = () => {

  const state = useUnit<StateKitModal | false>($isOpen)
  const close = useUnit(closeCreateKitModal)

  const [ name, setName ] = useState('')
  const [ priceCoins, setPriceCoins ] = useState('')
  const [ priceSubCoins, setPriceSubCoins ] = useState('')

  const { start: create, pending, data } = useUnit(createKitQuery)
  const { isError, message } = useQueryError(createKitQuery)

  useEffect(() => {
    if (data?.type === 'success') close()
  }, [ data, close ])

  return (
    <Modal isOpen={Boolean(state)} onClose={close}>
      {state && <>
        <h3>Создание набора на {state.mod_pack_name}</h3>

        <p className={s.desc}>Вы можете создать кит со своим названием и ценой, заполняйте данные аккуратно, их нельзя
          будет изменить.</p>

        <Input
          disabled={pending}
          tooltip="Название набора"
          type="text"
          focusOnMount={true}
          placeholder="Например, Набор архимага"
          onChange={e => setName(e.target.value)}
          value={name}
        />

        <div className={s.prices}>
          <Input
            disabled={pending}
            tooltip="Цена в монетах"
            type="number"
            placeholder="Например, 150"
            onChange={e => setPriceCoins(e.target.value)}
            value={priceCoins}
          />
          <Input
            disabled={pending}
            tooltip="Цена в сианах"
            type="number"
            placeholder="Например, 15 000"
            onChange={e => setPriceSubCoins(e.target.value)}
            value={priceSubCoins}
          />
        </div>

        <div className={s.actions}>
          {isError && <p className={s.error}>{message}</p>}
          <Button
            disabled={!name || (!priceSubCoins && !priceCoins)}
            onClick={() => create({
              mod_pack_id: state.mod_pack_id,
              name: name,
              price_sub_coins: priceSubCoins,
              price_coins: priceCoins
            })}
            loading={pending}
          >
            Создать
          </Button>
        </div>
      </>}

    </Modal>
  )
}