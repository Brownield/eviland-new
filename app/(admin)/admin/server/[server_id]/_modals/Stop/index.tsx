'use client'

import s from './Stop.module.css'

import { useState } from 'react'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $isOpen, closeStopServerModal } from './model'
import { Modal } from '@/app/_components/Modal'
import { stopQuery } from '@/app/(admin)/admin/server/[server_id]/_components/Manage/model'

export const Stop = () => {

  const $server_id = useUnit($isOpen)
  const close = useUnit(closeStopServerModal)

  const [ reason, setReason ] = useState('')
  const [ delay, setDelay ] = useState('')

  const onClose = () => {
    setReason('')
    setDelay('')
    close()
  }

  const { start: stop } = useUnit(stopQuery)

  return (
    <Modal
      isOpen={$server_id as boolean}
      style={{ display: 'flex', flexFlow: 'column nowrap' }}
      width={440}
      height={340}
      onClose={onClose}
    >
      <h3>Подтверждение действия</h3>

      <div>
        <p className={s.desc}>Вы уверены, что хотите выключить сервер? Все игроки будут принудительно отключены от
          сервера.</p>

        <Input
          value={reason}
          onChange={e => setReason(e.target.value)}
          placeholder="Причина выключения, не обязательно"
          tooltip="Покажется игрокам, если указано"
        />

        <Input
          value={delay}
          onChange={e => setDelay(e.target.value)}
          type="number"
          disablePadding
          placeholder="Задержка, не обязательно"
          tooltip="Время в секундах, через которое сервер выключится"
        />
      </div>

      <div className={s.actions}>
        <Button className={s.button} onClick={onClose} errored secondary>
          Отмена
        </Button>
        <Button
          className={s.button}
          onClick={() => {
            onClose()
            stop({
              server_id: $server_id,
              reason: reason,
              delay: delay
            })
          }}
        >
          Подтвердить
        </Button>
      </div>

    </Modal>
  )
}