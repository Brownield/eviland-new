'use client'

import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/Input'
import { Select } from '@/app/_components/Select'
import { useConfirmModal } from '@/app/lib/hooks'
import { useEffect, useState } from 'react'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { editGroupQuery, getGroupQuery } from '@/app/(admin)/admin/groups/edit/[group_id]/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { diff_objects } from '@/app/lib/misc/diff_objects'

export default function EditPage() {

  const { mod_packs } = useUnit($commonAdmin)
  const { data } = useUnit(getGroupQuery)
  const { start: edit } = useUnit(editGroupQuery)

  const [ values, setValues ] = useState<any>({})

  useEffect(() => {
    setValues(data)
  }, [ data ])

  const set = (name: string, value: string | number | null) => setValues({ ...values, [name]: value })

  const disabled = () => JSON.stringify(data) === JSON.stringify(values)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите изменить привилегию? Некоторые поля очень важные и могут на многое влиять.</p>,
    onAccept: () => edit({ group_id: data.id, values: diff_objects(data, values) })
  })

  return data && <AnimatedDiv>
    <div className={s.container}>
      <h3>Основные поля «{data.name}{data.mod_pack_name && (' на ' + data.mod_pack_name)}»</h3>

      <div className={s.main}>
        <Input
          tooltip="Название группы"
          value={values.name}
          onChange={e => set('name', e.target.value)}
        />

        <Select
          tooltip="Сервер группы"
          value={values.mod_pack_id ?? '*'}
          onChange={val => set('mod_pack_id', val)}
          placeholder="Выберите сервер"
          options={[ {
            name: 'Весь проект', value: '*'
          }, ...mod_packs?.filter((s: any) => s.env_status <= 3).map((server: any) => ({
            name: server.name + ' ' + server.version,
            value: server.id
          })) ]}
        />

        <Input
          tooltip="Название LuckPerms"
          value={values.lp_name}
          onChange={e => set('lp_name', e.target.value)}
        />

        <div className={s.color}>
          <Input
            classNameOverlay={s.colorInput}
            tooltip="Цвет на сайте"
            value={values.color}
            onChange={e => set('color', e.target.value)}
          />
          <Input
            classNameOverlay={s.colorInputGame}
            tooltip="Цвет в игре"
            value={values.game_color}
            onChange={e => set('game_color', e.target.value)}
          />
          <span style={{ background: values.color }} />
        </div>

        <Input
          placeholder="Если пусто, роль не синхронизируется"
          tooltip="ID в Discord"
          value={values.discord_id}
          onChange={e => set('discord_id', e.target.value)}
        />

        <div className={s.swap}>
          <Input
            placeholder="Опционально"
            tooltip="ID зависимой"
            value={values.dep_id}
            onChange={e => set('dep_id', e.target.value ? Number(e.target.value) : null)}
          />
          <Input
            placeholder="Опционально"
            tooltip="Цена привилегии, руб."
            value={values.price}
            onChange={e => set('price', e.target.value ? Number(e.target.value) : null)}
          />
        </div>

        {values.price && <Input
          placeholder="Опционально"
          tooltip="Требуемые права LP"
          value={values.dep_lp_rights}
          onChange={e => set('dep_lp_rights', e.target.value)}
        />}

        <Input
          placeholder="Обязательное поле"
          tooltip="Вес. Больше - важнее"
          value={values.weight}
          type="number"
          onChange={e => set('weight', Number(e.target.value))}
        />

        <div className={s.sendWrapper}>
          <Button disabled={disabled()} onClick={open}>Изменить</Button>
          <Button disabled={disabled()} secondary errored onClick={() => setValues(data)}>Отмена</Button>
        </div>

      </div>
    </div>
  </AnimatedDiv>
}