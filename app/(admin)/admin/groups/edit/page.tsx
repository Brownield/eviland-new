'use client'

import { useEffect, useState } from 'react'
import { Select } from '@/app/_components/Select'

import s from './page.module.css'
import Link from 'next/link'
import { useUnit } from 'effector-react'
import { groupsByModPackQuery } from '@/app/(admin)/admin/groups/edit/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { $commonAdmin } from '@/app/(admin)/admin/model'

export default function GroupsListPage() {

  const [ mod_pack, setModPack ] = useState()

  const { start: get, data, pending } = useUnit(groupsByModPackQuery)

  const { mod_packs } = useUnit($commonAdmin)

  useEffect(() => {
    if (mod_pack) get(mod_pack)
  }, [ mod_pack, get ])

  return (
    <AnimatedDiv>
      <Select
        disabled={pending}
        className={s.select}
        onChange={setModPack}
        value={mod_pack}
        placeholder="Выберите сборку"
        options={[ {
          name: 'Весь проект', value: '*'
        }, ...mod_packs.filter((mp: any) => mp.env_status <= 3).map((mp: any) => ({
          name: mp.name + ' ' + mp.version,
          value: mp.id
        })) ]}
      />

      {!mod_pack && <p>Выберите сборку, чтобы просмотреть её группы</p>}

      {mod_pack && data && <AnimatedDiv>
        {mod_pack === '*' ? (
          <h3>Общие группы проекта</h3>
        ) : (
          <h3>Группы сервера {data.server_name}</h3>
        )}
        <div className={s.container}>
          {data.list.map((group: any) => (
            <Link href={'/admin/groups/edit/' + group.id} className={s.card} key={group.id}>
              <h3 className={s.titleGroup} style={{ color: group.color }}>{group.name} <span>#{group.id}</span></h3>
              {group.price && <p className={s.field}>Цена: {group.price}</p>}
              <p className={s.field}>LuckPerms: {group.lp_name}</p>
            </Link>
          ))}
        </div>
      </AnimatedDiv>}
    </AnimatedDiv>
  )
}