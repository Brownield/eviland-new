'use client'

import { API_URL } from '@/app/lib/config'
import { clsx } from 'clsx'
import { Close, Trash } from '@/app/assets'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { useEffect } from 'react'
import { useUnit } from 'effector-react'
import { deleteKitItemQuery, getAdminKitQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/kits/[kit_id]/model'

import s from './page.module.css'
import { openCreateKitItemModal } from '@/app/(admin)/_modals/CreateKitItem/model'

export default function KitPage({ params }: { params: { kit_id: number } }) {

  const openKitItem = useUnit(openCreateKitItemModal)

  const { start: get, data } = useUnit(getAdminKitQuery)
  const { start: deleteItem } = useUnit(deleteKitItemQuery)
  const { isError, message } = useQueryError(getAdminKitQuery)

  useEffect(() => {
    getAdminKitQuery.reset()
    get(params.kit_id)
  }, [ params, get ])

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить предмет из набора? Это действие нельзя будет отменить.</p>,
    onAccept: kit_item_id => deleteItem(kit_item_id)
  })

  if (isError) return <p>{message}</p>

  return data && <AnimatedDiv>
    <h3>Изменение набора</h3>

    <div className={s.container}>
      {data.items.map((item: any) => (
        <div title={item.title} className={s.item} key={item.id}>
          <div onClick={() => open(item.id)} className={s.delete}>
            <Trash />
          </div>
          <img
            alt={item.title}
            className={s.image}
            src={API_URL + 'shop.image?id=' + item.id + '&fromSet=true'}
          />
          {item.amount > 1 ? <p className={s.amount}>{item.amount}</p> : null}
        </div>
      ))}

      <div
        onClick={() => openKitItem(data.id)}
        className={clsx(s.item, s.add)}
        title="Добавить предмет"
      >
        <div className={s.icon}>
          <Close />
        </div>
      </div>
    </div>
  </AnimatedDiv>
}