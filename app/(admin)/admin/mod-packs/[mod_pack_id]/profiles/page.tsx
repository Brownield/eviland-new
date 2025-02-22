'use client'

import { useEffect, useState } from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

import s from './page.module.css'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import {
  createModPackProfileQuery,
  deleteModPackProfileQuery,
  editModPackProfileQuery,
  getModPackProfileQuery
} from './model'
import { Input } from '@/app/_components/Input'
import { TextArea } from '@/app/_components/TextArea'
import { Button } from '@/app/_components/Button'
import { diff_objects } from '@/app/lib/misc/diff_objects'
import { useUnit } from 'effector-react'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Version } from '@/app/lib/misc/Version'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { CheckBox } from '@/app/_components/CheckBox'
import { CloseIcon } from 'next/dist/client/components/react-dev-overlay/internal/icons/CloseIcon'

export default function ClientPage({ params }: { params: { mod_pack_id: number } }) {

  const { start: get, data } = useUnit(getModPackProfileQuery)
  const { start: edit, pending } = useUnit(editModPackProfileQuery)
  const { isError, message } = useQueryError(editModPackProfileQuery)

  const [ profile_id, set_profile_id ] = useState(0)
  const [ values, setValues ] = useState(data)

  useEffect(() => {
    if (params.mod_pack_id)
      get({ mod_pack_id: params.mod_pack_id, profile_id: profile_id })

    return () => {
      getModPackProfileQuery.reset()
      editModPackProfileQuery.reset()
    }
  }, [ params, profile_id ])

  useEffect(() => {
    if (data) setValues(data)
  }, [ data ])

  const setVal = (value: any, param_name: string, is_number = false) => {
    setValues({ ...values, [param_name]: value === '' ? null : (is_number ? Number(value) : value) })
  }

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите изменить параметры сборки? Некоторые из них прямо влияют на
      работоспособность.</p>,
    onAccept: data => edit({ mod_pack_id: params.mod_pack_id, data: data, profile_id: profile_id }),
    onDecline: editModPackProfileQuery.reset,
    acceptName: 'Да, я знаю что делаю'
  })

  const is_active = values && data && JSON.stringify(values) !== JSON.stringify(data)

  const { mod_packs } = useUnit($commonAdmin)

  const { start: add, data: dataAdd } = useUnit(createModPackProfileQuery)

  useEffect(() => {
    if (dataAdd && dataAdd.profile_id) {
      set_profile_id(dataAdd.profile_id)
      createModPackProfileQuery.reset()
    }
  }, [ dataAdd ])

  const { start: remove, data: dataDelete, pending: pendingRemove } = useUnit(deleteModPackProfileQuery)

  const openDelete = useConfirmModal({
    content: <p>Вы уверены, что хотите полностью удалить этот профиль? Папка профиля сохранится, однако настройки
      вернуть будет нельзя.</p>,
    onAccept: () => remove(profile_id),
    acceptName: 'Да, удалить'
  })

  useEffect(() => {
    if (dataDelete && dataDelete.type === 'success') {
      set_profile_id(0)
      deleteModPackProfileQuery.reset()
    }
  }, [ dataDelete ])

  const incrementVersion = () => {
    const version = values.version
    const split = version.split('.')

    const major = Number(split[0])
    const minor = Number(split[1])
    const patch = Number(split[2])

    setVal([ major, minor, patch + 1 ].join('.'), 'version')
  }

  return mod_packs && (
    <AnimatedDiv>
      <ContextMenu
        points={[
          ...mod_packs.find((mp: any) => mp.id == params.mod_pack_id).profiles.map((pr: any) => ({
            event: () => set_profile_id(pr.id),
            active: pr.id === profile_id || (pr.primary && !profile_id),
            name: pr.name
          })),
          {
            name: <CloseIcon />,
            className: s.add,
            event: () => add(params.mod_pack_id)
          }
        ]}
      />

      {data && values && <AnimatedDiv>
        <h3 className={s.title}>{values.name} на сборке {data.mod_pack.name}</h3>

        <div className={s.container}>
          <div className={s.wrapper}>
            <Input
              disabled={pending}
              onChange={e => setVal(e.target.value, 'name')}
              value={values.name}
              tooltip="Название профиля"
              annotation="Отображается при выборе профиля в лаунчере. Должно быть уникальным для одной сборки."
              placeholder="Обязательное поле"
            />

            <div className={s.incVersion}>
              <Input
                disabled={pending}
                onChange={e => setVal(e.target.value, 'version')}
                value={values.version}
                tooltip="Версия файлов профиля"
                annotation="Версия профиля в формате mj.mi.pt, например, 1.0.0 или 0.4.12. Изменение этого поля заставит игроков с запущенной игрой перезайти, чтобы попаcть на сервер."
                placeholder="Обязательное поле"
              />
              <div onClick={() => incrementVersion()} className={s.add}><CloseIcon /></div>
            </div>

            <Input
              disabled={pending}
              onChange={e => setVal(e.target.value, 'asset_index')}
              value={values.asset_index}
              tooltip="Кастомный индекс асетов"
              annotation="Индекс асетов - это название файла индексов асетов, загружаемых в профиле. Это необходимо, если асеты на сборке изменённые. Если поле не заполнено, то будет использоваться название версии (т.е. все асеты будут стандартные)."
              placeholder="Необязательное поле"
            />

            <Input
              disabled={pending}
              onChange={e => setVal(e.target.value, 'java_version')}
              value={values.java_version}
              tooltip="Версия Java на профиле"
              annotation="Версия Java на профиле. Указание этого параметра указывает версию джавы, которая будет загружена пользователю на ПК. Значения: 8,10,11,12,17,18 etc."
              placeholder="Обязательное поле"
            />

            <Input
              disabled={pending}
              onChange={e => setVal(e.target.value, 'java_main_class')}
              value={values.java_main_class}
              tooltip="Java main class"
              annotation="Основной класс игры, чаще всего это net.minecraft.launchwrapper.Launch, обязательное поле"
              placeholder="Обязательное поле"
            />

            <Input
              disabled={pending}
              onChange={e => setVal(e.target.value, 'folder_name')}
              value={values.folder_name}
              tooltip="Название папки клиента"
              annotation="Название папки клиента, если не указано, используется название папки у основного клиента, если не указано и там, то будет равно названию сборки"
              placeholder="Необязательное поле"
            />

            <CheckBox
              disablePadding
              disabled={pending || values.primary}
              onChange={() => setVal(!values.primary, 'primary')}
              value={values.primary}
              annotation="Основной профиль доступен игрокам и отображается по умолчанию первым. Можно изменить значение, только выбрав другой профиль основным."
              placeholder="Сделать основным"
            />

            {!values.primary && <Button
              errored
              secondary
              loading={pendingRemove}
              className={s.delete}
              onClick={openDelete}
            >Удалить профиль</Button>}
          </div>

          <div className={s.wrapper2}>
            <TextArea
              placeholder="Class path"
              disabled={pending}
              tooltip="Class path, обязательно"
              annotation="Каждый новый файл или папку записывайте с новой строки, здесь указаны файлы, которые будут загружены вместе с игрой. Началом директории считается игровая директория сборки, указывать слэш в начале не следует"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'class_path')}
              value={values.class_path}
            />

            {Version.at(values.mod_pack.version).moreEqualsThen('1.18') && <TextArea
              placeholder="Module path"
              disabled={pending}
              tooltip="Module path, необязательн"
              annotation="Каждый новый файл или папку записывайте с новой строки, здесь указаны файлы, которые относятся к модулям. Используется на 1.18+"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'module_path')}
              value={values.module_path}
            />}

            <TextArea
              placeholder="Java flags"
              disabled={pending}
              tooltip="Java flags, необязательно"
              annotation="Каждый новый флаг записывайте с новой строки"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'java_flags')}
              value={values.java_flags}
            />

            <TextArea
              placeholder="Client flags"
              disabled={pending}
              tooltip="Клиентские флаги, необязательно"
              annotation="Каждый новый флаг записывайте с новой строки"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'client_flags')}
              value={values.client_flags}
            />
          </div>

          <div className={s.wrapper2}>
            <TextArea
              placeholder="Обновляемые файлы"
              disabled={pending}
              tooltip="Обновляемые файлы"
              annotation="Список файлов или папок (каждый с новой строки), которые будет обновляться на профиле пользователя при изменении на сервере"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'update')}
              value={values.update}
            />
            <TextArea
              placeholder="Проверяемые файлы"
              disabled={pending}
              tooltip="Проверяемые файлы"
              annotation="Файлы или папки, которые будут обновляться при изменении, кроме того в указанных папках все лишние файлы автоматически удаляются, также эти файлы и папки не могут быть изменены в процессе игры."
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'update_verify')}
              value={values.update_verify}
            />

            <TextArea
              placeholder="JSON опциональных модов"
              disabled={pending}
              tooltip="JSON опциональных модов"
              annotation="Это поле заполняется по определённой структуре"
              className={s.area}
              spellCheck={false}
              onChange={e => setVal(e.target.value, 'update_optional')}
              value={values.update_optional}
            />
          </div>

        </div>

        <div className={s.buttons}>
          <Button
            disabled={!is_active}
            loading={pending}
            className={s.button}
            onClick={() => open(diff_objects(data, values))}
          >Сохранить</Button>
          <Button
            disabled={!is_active || pending}
            className={s.button}
            onClick={() => {
              editModPackProfileQuery.reset()
              setValues(data)
            }}
            errored
            secondary
          >Отменить</Button>
          {isError && <p className={s.error}>{message}</p>}
        </div>
      </AnimatedDiv>}
    </AnimatedDiv>
  )
}