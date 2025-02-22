'use client'

import { Button } from '@/app/_components/Button'
import { CheckBox } from '@/app/_components/CheckBox'
import { Input } from '@/app/_components/Input'
import { Select } from '@/app/_components/Select'

import s from './AddRoleModal.module.css'
import { useEffect, useState } from 'react'
import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import { $isOpen, addRoleModalQuery, addRoleQuery, closeAddRoleModal } from './model'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { useQueryError } from '@/app/lib/hooks'

export const AddRoleModal = () => {

  const { mod_packs } = useUnit($commonAdmin)

  const [ mod_pack_id, set_mod_pack_id ] = useState(0)
  const [ server_id, set_server_id ] = useState(0)
  const [ group_id, set_group_id ] = useState(false)
  const [ duration, set_duration ] = useState('')

  const [ sync_bits_group, set_sync_bits_group ] = useState(true)

  const [ sync_web, set_sync_web ] = useState(true)
  const [ sync_ds, set_sync_ds ] = useState(true)
  const [ sync_game, set_sync_game ] = useState(true)

  const close = useUnit(closeAddRoleModal)
  const userId = useUnit($isOpen)

  const { start: get, pending, data } = useUnit(addRoleModalQuery)
  const { start: add, pending: pendingAdd, data: dataAdd } = useUnit(addRoleQuery)
  const { isError, message } = useQueryError(addRoleQuery)

  useEffect(() => {
    addRoleModalQuery.reset()
    set_mod_pack_id(0)
    set_server_id(0)
  }, [])

  useEffect(() => {
    if (userId) get({ user_id: userId, mod_pack_id: mod_pack_id, group_id: group_id })
  }, [ userId, mod_pack_id, group_id ])

  useEffect(() => {
    if (dataAdd?.type === 'success') {
      addRoleQuery.reset()
      close()
    }
  }, [ dataAdd ])

  return (
    <Modal
      width={530}
      height={392}
      isOpen={userId as boolean}
      onClose={close}
    >
      {data && <div style={{ display: 'flex', flexFlow: 'column nowrap' }}>
        <h3 className={s.title}>Выдача роли пользователю {data.username}</h3>

        <div className={s.selectSpace}>
          <Select
            className={s.area}
            disabled={pending}
            options={[
              { value: 0, name: 'На весь проект' },
              ...mod_packs.filter((mp: any) => mp.env_status <= 3).map((s: any) => ({
                name: s.name,
                value: s.id
              }))
            ]}
            value={mod_pack_id}
            onChange={val => {
              set_mod_pack_id(val)
              set_server_id(0)
              set_group_id(false)
            }}
            tooltip="Выберите, куда будет выдано"
          />

          {mod_pack_id ? <Select
            disabled={pending}
            className={s.area}
            options={[
              { value: 0, name: 'На все серверы' },
              ...mod_packs.filter((mp: any) => mp.id === mod_pack_id)[0].servers.map((s: any) => ({
                name: mod_packs.filter((mp: any) => mp.id === mod_pack_id)[0].name + ' ' + s.postfix,
                value: s.id
              }))
            ]}
            value={server_id}
            onChange={val => {
              set_server_id(val)
            }}
            tooltip="Выберите сервер"
          /> : null}
        </div>

        <div className={s.selectSpace}>
          <Select
            disabled={pending}
            className={s.area}
            options={[
              ...(data?.groups?.map((g: any) => ({
                name: <span style={{ color: g.color }}>{g.name}</span>,
                value: g.id
              })) ?? [])
            ]}
            value={group_id}
            onChange={val => {
              set_group_id(val)
              set_sync_bits_group(true)
              set_sync_web(true)
              set_sync_game(true)
              set_sync_ds(true)
            }}
            placeholder="Выберите привилегию"
            tooltip="Выдаваемая привилегия"
          />

          <Input
            disabled={pending}
            classNameOverlay={s.area}
            onChange={e => set_duration(e.target.value)}
            value={duration}
            type="number"
            placeholder="Срок выдачи, в днях"
            tooltip="Оставьте пустым, если вечно"
          />
        </div>

        {group_id ? <>
          <CheckBox
            onChange={() => {
              set_sync_bits_group(!sync_bits_group)
              set_sync_web(true)
              set_sync_game(true)
              set_sync_ds(true)
            }}
            disablePadding
            disabled={pending}
            placeholder="Принять синхронизацию от группы"
            className={s.checkbox}
            value={sync_bits_group}
          />

          <div className={s.wrapperCheckbox}>
            {data?.selected_group?.sync_bits & 1 ? <CheckBox
              onChange={() => set_sync_web(!sync_web)}
              disablePadding
              className={s.checkbox}
              disabled={pending || sync_bits_group}
              placeholder="Отображать на сайте"
              value={sync_web}
            /> : null}

            {data?.selected_group?.sync_bits & 2 ? <CheckBox
              onChange={() => set_sync_game(!sync_game)}
              disablePadding
              className={s.checkbox}
              disabled={pending || sync_bits_group}
              placeholder="Выдать в игре"
              value={sync_game}
            /> : null}

            {data?.selected_group?.sync_bits & 4 ? <CheckBox
              onChange={() => set_sync_ds(!sync_ds)}
              disablePadding
              className={s.area}
              disabled={pending || sync_bits_group}
              placeholder="Выдать в Discord"
              value={sync_ds}
            /> : null}
          </div>
        </> : null}

        <div className={s.buttonWrapper}>
          {isError && <p className={s.error}>{message}</p>}
          <Button
            disabled={pending || !group_id}
            loading={pendingAdd}
            onClick={() => add({
              user_id: userId,
              mod_pack_id: mod_pack_id,
              server_id: server_id,
              group_id: group_id,
              duration: duration,
              sync_bits_group: sync_bits_group,
              sync_web: sync_web,
              sync_ds: sync_ds,
              sync_game: sync_game
            })}
          >
            Выдать
          </Button>
        </div>
      </div>}
    </Modal>
  )
}