'use client'

import { Modal } from '@/app/_components/Modal'
import React, { useEffect, useState } from 'react'
import { useDebounce } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import {
  $isOpen,
  addKitItemQuery,
  closeCreateKitItemModal,
  searchKitItemsQuery
} from '@/app/(admin)/_modals/CreateKitItem/model'
import { Input } from '@/app/_components/Input'
import { Close } from '@/app/assets'
import { Preloader } from '@/app/_components/Preloader'
import { API_URL } from '@/app/lib/config'

import s from './CreateKitItem.module.css'
import { Button } from '@/app/_components/Button'
import { Range } from '@/app/_components/Range'

export const CreateKitItem = () => {

  const closeAction = useUnit(closeCreateKitItemModal)
  const kitId = useUnit($isOpen)

  const close = () => {
    closeAction()
    searchKitItemsQuery.reset()
    addKitItemQuery.reset()
    setItem(false)
    setNBT('')
    setStack(1)
    setSearch('')
  }

  const { start: searchAction, data, pending } = useUnit(searchKitItemsQuery)
  const { start: add, data: dataAdd, pending: pendingAdd } = useUnit(addKitItemQuery)

  const [ search, setSearch ] = useState('')
  const [ value ] = useDebounce<any>(search, 1000)

  useEffect(() => {
    if (value) searchAction({ search_string: value, kit_id: kitId })
  }, [ value, searchAction, kitId ])

  const [ item, setItem ] = useState<any>(false)
  const [ stack, setStack ] = useState(1)
  const [ nbt, setNBT ] = useState('')

  useEffect(() => {
    if (dataAdd) close()
  }, [ dataAdd ])

  return (
    <Modal isOpen={kitId as boolean} onClose={close}>
      <h3 className={s.title}>Добавление предмета в набор</h3>

      {item ? (
        <div title={item.mod_name} className={s.selected} key={item.id}>
          <img alt={item.title} src={API_URL + 'shop.image?id=' + item.id + '&fromItem=true'} className={s.image} />
          <p>{item.title}</p>
          <div onClick={() => setItem(false)} className={s.icon}>
            <Close />
          </div>
        </div>
      ) : <Input
        focusOnMount={true}
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Начните вводить название"
        disablePadding
      />}

      {data && !item && (
        <div className={s.container}>
          {data.list.map((item: any) => (
            <div
              onClick={() => setItem(item)} title={item.mod_name + ' (' + item.item_name + ')'}
              className={s.item}
              key={item.id}
            >
              <img alt={item.title} src={API_URL + 'shop.image?id=' + item.id + '&fromItem=true'} className={s.image} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      )}

      {item && item.stack_size > 1 && <Range
        min={1}
        max={item.stack_size}
        step={1}
        value={stack}
        onChange={e => setStack(e.target.value)}
        placeholder="Выберите количество"
      />}

      {item && <Input
        classNameOverlay={s.input}
        value={nbt}
        onChange={e => setNBT(e.target.value)}
        placeholder="Опц, sNBT теги"
      />}

      {item && stack && <div className={s.buttonWrapper}>
        <Button
          loading={pendingAdd}
          className={s.button}
          onClick={() => add({ item_id: item.id, stack_size: stack, kit_id: kitId, nbt_string: nbt })}
        >
          Добавить
        </Button>
      </div>}

      {pending && <Preloader />}

    </Modal>
  )
}