'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  closeCreateModModal,
  createModQuery,
  searchParentModQuery
} from '@/app/(admin)/_modals/CreateMod/model'
import { useEffect, useState } from 'react'

import s from './CreateMod.module.css'
import { Input } from '@/app/_components/Input'
import { TextArea } from '@/app/_components/TextArea'
import { CheckBox } from '@/app/_components/CheckBox'
import { Button } from '@/app/_components/Button'
import { useQueryError } from '@/app/lib/hooks'
import { SearchSelect } from '@/app/_components/SearchSelect'

export const CreateMod = () => {

  const state = useUnit($isOpen)
  const close = useUnit(closeCreateModModal)

  const [ name, set_name ] = useState('')
  const [ prefix, set_prefix ] = useState('')
  const [ description, set_description ] = useState('')
  const [ add_to_mod_pack, set_add_to_mod_pack ] = useState(true)
  const [ only_client, set_only_client ] = useState(false)
  const [ search_parent, set_search_parent ] = useState('')

  const { start: add, pending, data } = useUnit(createModQuery)
  const { message } = useQueryError(createModQuery)

  const { data: dataParent, pending: pendingPrent } = useUnit(searchParentModQuery)

  useEffect(() => {
    if (data?.type === 'success') {
      close()
      createModQuery.reset()
    }
  }, [ data ])

  return (
    <Modal isOpen={state as boolean} onClose={close}>
      {state && <>
        <h3 className={s.title}>Создание нового мода</h3>

        <div className={s.inputWrapper}>
          <Input
            disabled={pending}
            tooltip="Название мода"
            type="text"
            focusOnMount={true}
            placeholder="Например, Industrial Craft"
            onChange={e => set_name(e.target.value)}
            value={name}
          />
          <Input
            disabled={pending}
            tooltip="Идентификатор мода (modid)"
            type="text"
            placeholder="Например, ic2"
            onChange={e => set_prefix(e.target.value)}
            value={prefix}
          />
        </div>

        <TextArea
          disabled={pending}
          className={s.area}
          tooltip="Описание модификации"
          onChange={e => set_description(e.target.value)}
          value={description}
          placeholder="Описание, расскажите как можно больше"
        />

        <SearchSelect
          loading={pendingPrent}
          options={dataParent?.list ?? []}
          onChange={set_search_parent}
          onSearch={value => searchParentModQuery.start({
            mod_pack_id: state.mod_pack_id, search_string: value
          })}
          placeholder="Название родительского мода"
          tooltip="Родительский мод, опционально"
        />

        <CheckBox
          disabled={pending}
          onChange={() => set_add_to_mod_pack(!add_to_mod_pack)}
          disablePadding
          value={add_to_mod_pack}
          placeholder={'Добавить в сборку ' + state.mod_pack_name}
        />

        <CheckBox
          disabled={pending}
          onChange={() => set_only_client(!only_client)}
          value={only_client}
          placeholder={'Мод есть только на клиенте'}
        />

        <div className={s.buttonWrapper}>
          <p className={s.error}>{message}</p>
          <Button
            loading={pending}
            disabled={!description || !prefix || !name}
            onClick={() => add({
              mod_pack_id: state.mod_pack_id,
              name: name,
              prefix: prefix,
              description: description,
              parent_id: search_parent,
              add_to_mod_pack: add_to_mod_pack,
              only_client: only_client
            })}
          >
            Создать мод
          </Button>
        </div>
      </>}
    </Modal>
  )
}