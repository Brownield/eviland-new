'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  closeShopKitModal,
  shopKitModalQuery,
  shopPayKitQuery,
  StateShopKitModal
} from '@/app/(common)/_modals/ShopKit/model'
import { Success } from '@/app/assets'
import { Button } from '@/app/_components/Button'

import s from './ShopKit.module.css'
import { SelectServer } from '@/app/(common)/_modals/_components/SelectServer'
import { useEffect, useState } from 'react'
import { $common } from '@/app/model'
import { API_URL } from '@/app/lib/config'
import { useQueryError } from '@/app/lib/hooks'
import { Tip } from '@/app/_components/Tip'
import { payMethodText } from '@/app/lib/string/payMethodText'

export const ShopKit = () => {

  const closeEvent = useUnit(closeShopKitModal)

  const close = () => {
    closeEvent()
    set_server_id(undefined)
    shopKitModalQuery.reset()
    shopPayKitQuery.reset()
  }

  const state = useUnit<StateShopKitModal | false>($isOpen)

  const { data, start: getModal } = useUnit(shopKitModalQuery)
  const { pending, data: dataPay, start: pay } = useUnit(shopPayKitQuery)
  const { isError, message } = useQueryError(shopPayKitQuery)

  const { session } = useUnit($common)

  const [ server_id, set_server_id ] = useState()

  useEffect(() => {
    if (state) getModal({ kit_id: state.kit_id, server_id: server_id })
  }, [ getModal, state, server_id ])

  return (
    <Modal isOpen={state as boolean} onClose={close} width={547} height={360}>
      {state && !server_id && (
        <SelectServer
          mod_pack_id={state.mod_pack_id}
          set_server_id={set_server_id}
        />
      )}

      {dataPay && <SuccessPay
        state={dataPay}
        close={close}
      />}

      {state && !dataPay && data && (
        <div className={s.overlay}>
          <h3>Покупка игрового набора</h3>
          <p>Название: {data.name}</p>
          <p>Сервер: {data.mod_pack.name} {data.server.postfix}</p>
          {data.price_coins && <p>Цена в монетах: {data.price_coins}</p>}

          <h3>Содержание набора</h3>
          <div className={s.container}>
            {data.items.map((item: any) => <Item item={item} key={item.id} />)}
          </div>

          <div className={s.wrapperButtons}>
            {isError && <p className={s.error}>{message}</p>}

            {data.price_coins && (session.coins >= data.price_coins ? (
              <Button
                loading={pending}
                onClick={() => pay({
                  kit_id: data.id,
                  server_id: server_id,
                  type: 1
                })}
              >Купить за монеты</Button>
            ) : <p>Недостаточно средств</p>)}
          </div>
        </div>
      )}
    </Modal>
  )
}

const SuccessPay = ({ close, state }: { close: any, state: any }) => {
  return (
    <div className={s.overlaySuccess}>
      <div className={s.wrapperSuccess}>
        <Success />
        <h3>Благодарим за покупку</h3>
        <p>Вы успешно купили набор. Ваш
          баланс {payMethodText(state.balance, state.method, true)}.
          Нажмите «i» в игре, чтобы забрать набор</p>
        <Button onClick={close} className={s.buttonSuccess}>
          Отлично
        </Button>
      </div>
    </div>
  )
}

const Item = ({ item }: { item: any }) => {

  return (
    <Tip
      content={(
        <>
          <h3>{item.title}</h3>
          <p>Количество: {item.amount}</p>
          {item.stack_size > 1 && <p>В стаке: {item.stack_size}</p>}
          <p>Из мода: {item.mod_name}</p>
        </>
      )}
    >
      {ref => (
        <div ref={ref} className={s.item}>
          <img className={s.iconItem} alt={item.title} src={API_URL + 'shop.image?id=' + item.id + '&fromSet=true'} />
          {item.amount > 1 && <p className={s.amount}>{item.amount}</p>}
        </div>
      )}
    </Tip>
  )
}