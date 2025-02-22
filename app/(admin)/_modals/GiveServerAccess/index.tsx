'use client'

import { useEffect, useState } from 'react'

import s from './GiveServerAccess.module.css'
import { clsx } from 'clsx'
import { Modal } from '@/app/_components/Modal'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  closeGiveServerAccessModal,
  giveServerAccessQuery
} from '@/app/(admin)/_modals/GiveServerAccess/model'
import { useQueryError } from '@/app/lib/hooks'

export const GiveServerAccess = () => {

  const { data, pending, start } = useUnit(giveServerAccessQuery)
  const { isError, message } = useQueryError(giveServerAccessQuery)

  const onClose = useUnit(closeGiveServerAccessModal)
  const close = () => {
    giveServerAccessQuery.reset()
    set_value('')
    set_affair_type(1)
    onClose()
  }
  const state = useUnit($isOpen)

  const [ affair_type, set_affair_type ] = useState<1 | 2>(1)
  const [ value, set_value ] = useState('')

  const set_affair = (id: 1 | 2) => {
    set_affair_type(id)
    set_value('')
  }

  useEffect(() => {
    if (data?.type === 'success') close()
  }, [ data ])

  return (
    <Modal isOpen={state as boolean} onClose={close}>
      {state && <>
        <h3>Выдать право доступа ({state.type ? 'Разрешено' : 'Запрещено'})</h3>

        <p className={s.desc}>Будьте внимательны при заполнении этой формы. Если пользователя или группы не существует,
          вам напишет ошибку.
          Регистр заполняемых полей не важен.</p>

        <div className={s.typeSelect}>

          <p onClick={() => set_affair(1)} className={clsx(affair_type === 1 && s.active)}>Пользователю</p>
          <p onClick={() => set_affair(2)} className={clsx(affair_type === 2 && s.active)}>Группе</p>

        </div>

        <Input
          focusOnMount={true}
          value={value}
          onChange={e => set_value(e.target.value)}
          placeholder={affair_type === 1 ? 'Введите ник' : 'Введите ID группы'}
          tooltip="Обязательное поле"
        />

        <div className={s.resultWrapper}>
          {isError && <p>{message}</p>}

          <Button
            loading={pending}
            onClick={() => start({
              server_id: state.server_id,
              is_allowed: state.type,
              affair_type: affair_type,
              affair_id: value
            })}
          >
            Добавить
          </Button>
        </div>
      </>}
    </Modal>
  )
}