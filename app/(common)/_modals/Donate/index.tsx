'use client'

import { useUnit } from 'effector-react'
import { $isOpen, closeDonateModal, donateModalQuery, payGroupModalQuery } from '@/app/(common)/_modals/Donate/model'
import { Modal } from '@/app/_components/Modal'
import { SelectServer } from '@/app/(common)/_modals/_components/SelectServer'
import { useEffect, useState } from 'react'
import { DonateContent } from '@/app/(common)/_modals/_components/DonateContent'

export const Donate = () => {

  const closeEvent = useUnit(closeDonateModal)
  const state = useUnit($isOpen)

  const close = () => {
    donateModalQuery.reset()
    payGroupModalQuery.reset()
    closeEvent()
    set_server_id(false)
  }

  const [ server_id, set_server_id ] = useState(false)

  const { start: get, data } = useUnit(donateModalQuery)

  useEffect(() => {
    if (server_id && state) get({ group_id: state.group_id, server_id: server_id })
  }, [ state, server_id, get ])

  return (
    <Modal isOpen={state as boolean} onClose={close} width={900} height={550}>
      {!server_id && state && (
        <SelectServer
          mod_pack_id={state.mod_pack_id}
          set_server_id={set_server_id}
        />
      )}

      {server_id && data && <DonateContent onClose={close} />}
    </Modal>
  )
}