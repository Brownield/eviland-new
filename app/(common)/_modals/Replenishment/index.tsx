'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  closeReplenishmentModal,
  prepareQuery,
  sumQuery,
  waitQuery
} from '@/app/(common)/_modals/Replenishment/model'

import { Success } from './components/Success'
import { Waiting } from './components/Waiting'
import { Content } from './components/Content'

export const Replenishment = () => {

  const onClose = useUnit(closeReplenishmentModal)
  const isOpen = useUnit($isOpen)

  const { data, pending } = useUnit(waitQuery)

  const close = () => {
    waitQuery.reset()
    sumQuery.reset()
    prepareQuery.reset()
    onClose()
  }

  return (
    <Modal onOpenQuery={prepareQuery} isOpen={isOpen} onClose={close} width={800} height={450}>
      {!pending ? (
        data?.type === 'success' ? (
          <Success close={close} state={data} />
        ) : <Content />
      ) : <Waiting />}
    </Modal>
  )
}