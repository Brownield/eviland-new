'use client'

import { API_URL } from '@/app/lib/config'
import { Edit } from '@/app/assets'
import { Input } from '@/app/_components/Input'
import { Select } from '@/app/_components/Select'
import { Button } from '@/app/_components/Button'

import s from './page.module.css'
import { ChangeEvent, useEffect, useState } from 'react'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { getModPackEditQuery, getModPackSingleQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/(common)/model'
import { diff_objects } from '@/app/lib/misc/diff_objects'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { TextArea } from '@/app/_components/TextArea'

export default function CommonPage({ params }: { params: { mod_pack_id: number } }) {

  const { versions } = useUnit($commonAdmin)

  const { start: get, data } = useUnit(getModPackSingleQuery)
  const { start: edit, pending } = useUnit(getModPackEditQuery)
  const { isError, message } = useQueryError(getModPackEditQuery)

  useEffect(() => {
    get(params.mod_pack_id)
  }, [ params ])

  const [ values, setValues ] = useState(data)

  useEffect(() => {
    if (data) setValues(data)
  }, [ data ])

  const setVal = (value: any, param_name: string, is_number = false) => {
    setValues({ ...values, [param_name]: value === '' ? null : (is_number ? Number(value) : value) })
  }

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите изменить параметры сборки? Некоторые из них прямо влияют на
      работоспособность.</p>,
    onAccept: data => edit({ mod_pack_id: params.mod_pack_id, data: data }),
    onDecline: getModPackEditQuery.reset,
    acceptName: 'Да, я знаю что делаю'
  })

  const [ photo, setPhoto ] = useState<ArrayBuffer | string | null>(null)

  const onChangePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const reader = new FileReader()
    reader.readAsDataURL(e.target.files?.[0] as File)
    reader.onloadend = function () {
      setPhoto(reader.result)
      setVal(reader.result, 'image_data')
    }
  }

  const is_active = values && data && JSON.stringify(values) !== JSON.stringify(data)

  return values && data && <AnimatedDiv>
    <div
      className={s.image}
      style={{ backgroundImage: 'url(' + (photo ?? (API_URL + 'picture.view?w=1000&hash=' + data.image_hash)) + ')' }}
    >
      {!pending ? <label htmlFor="selectServerBack" className={s.edit}>
        Изменить фон <Edit />
      </label> : null}
      <input
        accept="image/png, image/jpeg"
        onChange={onChangePhoto}
        className={s.selectInput}
        name="server_back"
        id="selectServerBack"
        type="file"
      />
      <div className={s.backdrop} />

      <div className={s.titleBlock}>
        <h2>{values.name}</h2>
        <p>{values.slog}</p>
      </div>

    </div>

    <div className={s.container}>
      <div className={s.information}>
        <h3 className={s.title}>Основная информация</h3>

        <Input
          disabled={pending}
          onChange={e => setVal(e.target.value, 'name')}
          value={values.name}
          tooltip="Название сборки"
          placeholder="Введите название сборки"
        />

        <Input
          disabled={pending}
          onChange={e => setVal(e.target.value, 'short')}
          value={values.short}
          tooltip="Короткое название"
          placeholder="2-3 буквы сокращённого названия (TS, TF, EM)"
        />

        <Input
          disabled={pending}
          onChange={e => setVal(e.target.value, 'slog')}
          value={values.slog}
          tooltip="Слоган сборки"
          placeholder="2-3 слова о сборке"
        />

        <Select
          disabled={pending}
          onChange={val => setVal(val, 'type_id')}
          value={values.type_id}
          tooltip="Тип сборки"
          placeholder="Выберите тип сборки"
          options={data.types.map((type: any) => ({
            name: type.name,
            value: type.id
          }))}
        />

        <Select

          disabled={pending}
          onChange={val => setVal(val, 'version_id')}
          value={values.version_id}
          tooltip="Версия Minecraft"
          placeholder="Выберите версию Minecraft"
          options={versions.map((version: any) => ({
            name: version.name,
            value: version.id
          }))}
        />

        <Select
          disabled={pending}
          onChange={val => setVal(val, 'env_status')}
          value={values.env_status}
          tooltip="Техническое состояние"
          placeholder="Выберите тех. состояние"
          options={[
            {
              name: 'Открыт',
              value: 1
            },
            {
              name: 'На бета-тестировании',
              value: 2
            },
            {
              name: 'В активной разработке',
              value: 3
            },
            {
              name: 'В неактивной разработке',
              value: 4
            },
            {
              name: 'Не разрабатывается',
              value: 5
            },
            {
              name: 'Помечен на удаление',
              value: 6
            }
          ]}
        />

        <Input
          disabled={pending}
          onChange={e => setVal(e.target.value, 'staff_discord_role')}
          value={values.staff_discord_role}
          tooltip="ID роли Discord общего состава сервера"
          placeholder="ID роли состава сервера"
        />

        <Input
          style={{ color: values.color }}
          disabled={pending}
          onChange={e => setVal(e.target.value, 'color')}
          value={values.color}
          tooltip="HEX код цвета сервера"
          placeholder="Например, #AABBCC"
        />
      </div>

      <div style={{ flex: '1 0 auto' }}>

        <h3 className={s.title}>Социальное описание</h3>

        <Input
          disabled={pending}
          onChange={e => setVal(e.target.value, 'description')}
          value={values.description}
          tooltip="Короткое описание сервера"
          placeholder="Не длинное описание"
        />

        <TextArea
          disabled={pending}
          value={values.about ?? ''}
          placeholder="Длинное описание сервера"
          onChange={e => setVal(e.target.value, 'about')}
          className={s.about}
          tooltip="Полное описание сервера, учитывайте, что на странице сервера этот текст пишется большими буквами"
        />

      </div>
    </div>

    <div className={s.buttons}>
      <Button
        loading={pending}
        disabled={!is_active}
        className={s.button}
        onClick={() => open(diff_objects(data, values))}
      >Сохранить</Button>
      <Button
        disabled={!is_active || pending}
        className={s.button}
        onClick={() => {
          getModPackEditQuery.reset()
          setValues(data)
        }}
        secondary
        errored
      >Отменить</Button>
      {isError ? <p className={s.error}>{message}</p> : null}
    </div>
  </AnimatedDiv>
}