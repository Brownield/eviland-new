'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import { $isOpen, closeShopItemModal, payItemQuery, shopItemModalQuery } from '@/app/(common)/_modals/ShopItem/model'
import { useEffect, useState } from 'react'
import { SelectServer } from '@/app/(common)/_modals/_components/SelectServer'
import { Success } from './_components/Success'
import { Content } from '@/app/(common)/_modals/ShopItem/_components/Content'

export const ShopItem = () => {

  const closeEvent = useUnit(closeShopItemModal)
  const state = useUnit($isOpen)

  const [ server_id, set_server_id ] = useState(false)

  const close = () => {
    shopItemModalQuery.reset()
    payItemQuery.reset()
    closeEvent()
    set_server_id(false)
  }

  const { start: get, data } = useUnit(shopItemModalQuery)
  const { data: dataPay } = useUnit(payItemQuery)

  useEffect(() => {
    if (server_id && state) get({ item_id: state.item_id, server_id: server_id })
  }, [ state, server_id, get ])

  return (
    <Modal isOpen={state as boolean} width={1200} height={650} onClose={close}>

      {!server_id && state && (
        <SelectServer
          mod_pack_id={state.mod_pack_id}
          set_server_id={set_server_id}
        />
      )}

      {server_id && data && (
        dataPay ? (
          <Success state={dataPay} close={close} />
        ) : (
          <Content close={close} />
        )
      )}
    </Modal>
  )
}