'use client'

import React, { useEffect } from 'react'
import { useUnit } from 'effector-react'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { getAdminKitsQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/kits/model'

import s from './layout.module.css'
import { ActiveLink } from '@/app/_components/ActiveLink'
import { decl } from '@/app/lib/string/decl'
import { openCreateKitModal } from '@/app/(admin)/_modals/CreateKit/model'

export default function KitsLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: { mod_pack_id: number }
}>) {

  const { start: get, data } = useUnit(getAdminKitsQuery)

  useEffect(() => {
    get(params.mod_pack_id)
  }, [ params, get ])

  const createKit = useUnit(openCreateKitModal)

  return (
    data && <AnimatedDiv className={s.wrapper}>

      <div className={s.list}>
        <h3>Киты на {data.mod_pack_name}</h3>

        {data.list.map((kit: any) => (
          <ActiveLink
            href={'/admin/mod-packs/' + params.mod_pack_id + '/kits/' + kit.id}
            activeClassName={s.active}
            className={s.card}
            key={kit.id}
          >
            <h3>{kit.name}</h3>

            {kit.price_coins && (
              <p>{decl('{} монета', '{} монеты', '{} монет', kit.price_coins)}</p>
            )}

            {kit.price_subcoins && (
              <p>{decl('{} сиана', '{} сианы', '{} сиан', kit.price_subcoins)}</p>
            )}

            <p>{decl('{} предмет', '{} предмета', '{} предметов', kit.count_items)}</p>
          </ActiveLink>
        ))}

        <p className={s.nothing}>
          {data.list.length < 1 ? (
            'Ничего нет.'
          ) : (
            decl('{} набор', '{} набора', '{} наборов', data.list.length)
          )}
          <span
            className={s.add} onClick={() => createKit({
            mod_pack_name: data.mod_pack_name,
            mod_pack_id: params.mod_pack_id
          })}
          >Добавить</span>
        </p>
      </div>

      <div className={s.content}>
        {children}
      </div>
    </AnimatedDiv>
  )
}