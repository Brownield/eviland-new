'use client'

import { useEffect, useState } from 'react'
import { Modal } from '@/app/_components/Modal'
import { Input } from '@/app/_components/Input'
import { clsx } from 'clsx'
import { Select } from '@/app/_components/Select'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import {
  $isOpen, addAccessQuery,
  addAccessRightModalQuery,
  closeAddAccessRightModal
} from '@/app/(admin)/_modals/AddAccessRight/model'

import s from './AddAccessRight.module.css'
import { useQueryError } from '@/app/lib/hooks'

export const AddAccessRight = () => {

  const affairId = useUnit($isOpen)
  const close = useUnit(closeAddAccessRightModal)

  const [ right, setRight ] = useState('')
  const [ flag, setFlag ] = useState(1)
  const [ modPack, setModPack ] = useState(0)
  const [ context, setContext ] = useState('')

  const { data } = useUnit(addAccessRightModalQuery)
  const { pending, start: addRight, data: addState } = useUnit(addAccessQuery)
  const { isError, message } = useQueryError(addAccessQuery)

  useEffect(() => {
    if (addState?.type === 'success') close()
  }, [ addState ])

  return (
    <Modal
      isOpen={affairId as boolean}
      queryPayload={affairId}
      onOpenQuery={addAccessRightModalQuery}
      height={330}
      onClose={close}
    >
      {data?.affair?.type === 'user' ? (
        <h3>Добавление права пользователю {data?.affair?.username}</h3>
      ) : (
        <h3>Добавление права группе {data?.affair?.name}</h3>
      )}

      <Input
        classNameOverlay={clsx(s.rightInput, s.input)}
        value={right}
        onChange={e => {
          setRight(e.target.value)
          addAccessQuery.reset()
        }}
        tooltip="Список прав временно недоступен"
        placeholder="Введите право, пример: web.user.gift_codes"
        disabled={pending}
      />

      <div className={s.wrapperInputs}>
        <Select
          disabled={pending}
          className={s.input}
          onChange={setModPack}
          value={modPack}
          tooltip="Сборка, если используется"
          placeholder="Не выбрано"
          options={[
            { name: 'Не указано', value: 0 },
            ...(data?.mod_packs?.map((mod_pack: any) => ({
              name: mod_pack.name,
              value: mod_pack.id
            })) ?? [])
          ]}
        />

        <Select
          disabled={pending}
          className={s.input}
          value={flag}
          tooltip="Флаг выдачи"
          onChange={setFlag}
          options={[
            { name: 'Запретить', value: 0 },
            { name: 'Разрешить', value: 1 }
          ]}
        />
      </div>

      <Input
        disabled={pending}
        classNameOverlay={s.input}
        className={s.context}
        value={context}
        onChange={e => {
          setContext(e.target.value)
          addAccessQuery.reset()
        }}
        tooltip="Контекст, не заполняйте, если не знаете"
        placeholder="JSON текст, не обязательно"
      />

      <div className={s.buttonWrapper}>
        {isError ? <p className={s.error}>{message}</p> : null}
        <Button
          loading={pending}
          className={s.button}
          onClick={() => addRight({
            affair_id: affairId,
            right_name: right,
            mod_pack_id: modPack,
            value: flag,
            context: context
          })}
        >
          Добавить
        </Button>
      </div>
    </Modal>
  )
}