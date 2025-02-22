'use client'

import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { useEffect, useState } from 'react'
import { Modal } from '@/app/_components/Modal'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'

import s from './ShopItem.module.css'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  closeShopItemModal, deleteShopItemQuery,
  editShopItemQuery,
  getShopItemModalQuery, StateItemModal
} from '@/app/(admin)/_modals/ShopItem/model'

export const ShopItem = () => {

  const state = useUnit($isOpen)
  const close = useUnit(closeShopItemModal)

  const { data } = useUnit(getShopItemModalQuery)
  const { start: save, data: saveData, pending } = useUnit(editShopItemQuery)
  const { isError, message } = useQueryError(editShopItemQuery)

  const [ coins, setCoins ] = useState('')
  const [ sians, setSians ] = useState('')
  const [ voting, setVoting ] = useState('')
  const [ title, setTitle ] = useState('')
  const [ nbt, setNbt ] = useState('')
  const [ notes, setNotes ] = useState('')

  useEffect(() => {
    if (!data) return

    setCoins(data?.price?.[1] ?? '')
    setSians(data?.price?.[2] ?? '')
    setVoting(data?.price?.[3] ?? '')
    setTitle(data?.custom_title ?? '')
    setNbt(data?.nbt ?? '')
    setNotes(data?.notes ?? '')
  }, [ data ])

  useEffect(() => {
    if (saveData?.type === 'success') {
      editShopItemQuery.reset()
      close()
    }
  }, [ saveData?.type ])

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить предмет? Он больше не будет доступен для покупки в магазине.</p>,
    onAccept: assoc_id => deleteShopItemQuery.start(assoc_id),
    acceptName: 'Да, удалить'
  })

  return (
    <Modal
      queryPayload={state}
      onOpenQuery={getShopItemModalQuery}
      isOpen={state as boolean}
      width={700}
      height={400}
      style={{ display: 'flex', flexFlow: 'column nowrap' }}
      onClose={close}
    >
      <div className={s.wrapper}>
        <h3>Предмет «{data?.title}»</h3>

        <p className={s.desc}>Обязательно укажите хотя бы одну цену. Если устанавливаете сианы и монеты, цена в монетах
          должна быть выгоднее относительно курса.</p>

        <div className={s.priceWrapper}>
          <Input
            disabled={pending}
            type="number"
            value={coins}
            focusOnMount={true}
            onChange={(e) => setCoins(e.target.value)}
            placeholder="Опц, можно не целое"
            tooltip="Цена в монетах"
          />

          <Input
            disabled={pending}
            type="number"
            value={sians}
            onChange={(e) => setSians(e.target.value)}
            placeholder="Опц, целое"
            tooltip="Цена в сианах"
          />

          <Input
            disabled={pending}
            type="number"
            value={voting}
            onChange={(e) => setVoting(e.target.value)}
            placeholder="Опц, целое"
            tooltip="Цена в голосах"
          />

        </div>

        <div className={s.wrapperTexts}>
          <Input
            disabled={pending}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Опц, новое название"
            tooltip="Перезапись названия"
          />

          <Input
            disabled={pending}
            className={s.nbtInput}
            type="text"
            value={nbt}
            onChange={(e) => setNbt(e.target.value)}
            placeholder="Опц, sNBT теги"
            tooltip="NBT будет добавлено при выдаче"
          />
        </div>

        <Input
          disabled={pending}
          type="text"
          disablePadding
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Опц, примечания"
          tooltip="Примечания будут показаны игроку при покупке"
        />

        <div className={s.actions}>
          {isError && <p className={s.err}>{message}</p>}
          {data?.item_assoc_id && <Button
            loading={pending}
            onClick={() => {
              close()
              deleteShopItemQuery.reset()
              open(data?.item_assoc_id)
            }}
            secondary
            errored
          >Удалить</Button>}
          <Button
            loading={pending}
            onClick={() => save({
              item_id: data?.item_id,
              mod_pack_id: (state as StateItemModal).mod_pack_id,
              associative_id: data?.item_assoc_id,
              price_coins: coins,
              price_sub_coins: sians,
              price_voting: voting,
              custom_name: title,
              nbt_string: nbt,
              notes: notes
            })}
          >Сохранить</Button>
        </div>
      </div>
    </Modal>
  )
}