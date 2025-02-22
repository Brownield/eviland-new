'use client'

import s from './page.module.css'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { editServerQuery, getServerManageQuery } from '@/app/(admin)/admin/server/[server_id]/manage/model'
import { diff_objects } from '@/app/lib/misc/diff_objects'
import { Button } from '@/app/_components/Button'
import { Select } from '@/app/_components/Select'
import { CopyArea } from '@/app/_components/CopyArea'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { StringSetting } from '../_components/StringSetting'
import { BooleanSetting } from '@/app/(admin)/admin/server/[server_id]/_components/BooleanSetting'

export default function ManagePage({ params }: { params: { server_id: number } }) {

  const { start: get, data } = useUnit(getServerManageQuery)
  const { isError, message } = useQueryError(getServerManageQuery)
  const { isError: isErrorEdit, message: messageEdit } = useQueryError(editServerQuery)

  const { start: edit, pending } = useUnit(editServerQuery)

  const { hosts } = useUnit($commonAdmin)

  useEffect(() => {
    get(params.server_id)
    return () => {
      getServerManageQuery.reset()
      editServerQuery.reset()
    }
  }, [ params, get ])

  const [ values, setValues ] = useState<Record<string, any>>({})

  useEffect(() => {
    if (data) setValues(data.environment)
  }, [ data ])

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите изменить параметры среды исполнения сервера? Все параметры на работоспособность
      сервера.
      Для вступления изменений в силу нужна будет перезагрузка.</p>,
    onAccept: values => edit({ server_id: params.server_id, data: values }),
    acceptName: 'Да, я знаю что делаю'
  })

  const is_active = values && data && JSON.stringify(values) !== JSON.stringify(data.environment)

  if (isError) return <p>{message}</p>

  return data && values && <AnimatedDiv>
    <div className={s.overlay}>

      <div className={s.settings}>
        <h3 className={s.title}>Настройки для {data.mod_pack_name} {data.postfix}</h3>

        <div className={s.container}>

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="postfix"
            tooltip="Постфикс сервера"
            placeholder="#1, #2, etc. Обязательно"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="max_online"
            tooltip="Лимит онлайна"
            placeholder="Обязательно, например 100"
          />

          <Select
            className={s.select}
            disabled={pending}
            onChange={(val: any) => setValues({ ...values, host_id: val === '' ? null : val })}
            value={values.host_id}
            tooltip="Хост сервера"
            placeholder="Выберите хост сервера"
            options={hosts.map((host: any) => ({
              name: host.name + ' (' + host.location + ') #' + host.id,
              value: host.id
            }))}
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="discord_chat_id"
            tooltip="ID чата в Discord"
            placeholder="Пусто, если не используется"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="path_name"
            tooltip="Название папки сервера"
            placeholder="Обязательное поле"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="vipe_date"
            tooltip="Дата последнего вайпа дд-мм-гггг"
            placeholder="Обязательное поле"
          />

          <CopyArea
            className={s.copy}
            loading={pending}
            title="Секретный код сервера:"
            value={values.token}
            hidden={true}
          />

          <Select
            disabled={pending}
            onChange={val => setValues({ ...values, availability: val })}
            value={values.availability}
            tooltip="Состояние доступности"
            placeholder="Выберите состояние"
            options={[
              { name: 'Доступен всем игрокам', value: 1 },
              { name: 'На тех. работах', value: 2 },
              { name: 'В разработке', value: 3 },
              { name: 'Недоступен', value: 4 }
            ]}
          />

        </div>

      </div>

      <div>
        <h3 className={s.title}>Среда исполнения</h3>

        <div className={s.wrapper}>

          <div className={s.wrapperContent}>

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="core_jar_file"
              tooltip="Имя Jar файла ядра"
              placeholder="Имя файла запуска, расширение .jar"
              desc={'Имя .jar файла ядра, наапример, minecraft_server.jar. Имя файла можно посмотреть в главной директории сервера. Поле обязательно для работы сервера.'}
            />

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="added_jvm_flags"
              tooltip="JVM флаги запуска"
              placeholder="JVM флаги, оставьте пустым, если не используется"
              desc={'JVM флаги нужны для указания параметром VM машины. О существующих флагах и об их назначении можно прочитать в интернете. Флаги надо указывать через проблел, с приставкой "-". Например "-XmS=2G"'}
            />

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="core_mainclass"
              tooltip="Имя главного класса ядра"
              placeholder={'Главный класс ядра, не обязательное поле'}
              desc={'Оставьте пустым, если не используется. Если не указано, будет произведена попытка автоматического поиска. Измените, если сервер не запустится.'}
            />

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="log4j_config"
              tooltip="Путь до файла настроек log4j"
              placeholder={'Путь до файла log4j в формате .xml'}
              desc={'Путь до файла настроек log4j в формате .xml. Оставьте пустым, чтобы применить стандартный конфиг для выбранной версии. Путь не должен начинаться с /. Если файл лежит в главной директории сервера, то путь до него будет выглядеть так: "log4j_config.xml"'}
            />

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="java_dir"
              tooltip="Полный пусть до Java"
              placeholder={'/usr/lib/jvm и так далее'}
              desc={'Полный путь до Java. Не должно заканчиваться на слеш. Добавьте /bin, если используется JDK версия. Обязательно, если не указано java_version'}
            />

            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="added_class_path"
              tooltip="Дополнительные файлы запуска"
              placeholder={'Дополнительные файлы загрузки, через :'}
              desc={'(added_class_path) При загрузке сервера дополнительные файлы будут включены в список загружаемых файлов. Указываются через ":". Оставьте пустым, если не используется'}
            />
          </div>

          <div className={s.ramWrapper}>
            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="gc_memory"
              tooltip="GC RAM"
              placeholder={'256M ex.'}
              desc={'Количество памяти, до которого будет GC будет очищать буфер, если это возможно. Формат с припиской M или G. Например 256M или 2G'}
            />
            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="min_memory"
              tooltip="MIN RAM"
              placeholder={'1G ex.'}
              desc={'Минимальное количество памяти для сервера. Не может быть больше максимального. Формат с припиской M или G. Например 256M или 2G'}
            />
            <StringSetting
              loading={pending}
              values={values}
              setValues={setValues}
              name="max_memory"
              tooltip="MAX RAM"
              placeholder={'2G ex.'}
              desc={'Максимально доступное количество памяти для сервера. Формат с припиской M или G. Например 256M или 2G'}
            />

            {!values.java_dir && (
              <StringSetting
                loading={pending}
                values={values}
                setValues={setValues}
                name="java_version"
                tooltip="Версия Java"
                placeholder={'8, 11, 12, 17, 18, etc.'}
                desc={'Версия Java. Указание этого параметра указывает версию джавы. Которая автоматически установится, если её не существует. Оставьте поле пустым, чтобы указать путь до Java в ручную. Значения: 8,10,11,12,17,18 etc. Обязательно, если не указано java_dir'}
              />
            )}

            <BooleanSetting
              name="aikar_jvm_flags"
              tooltip="Использовать Aikar JVM флаги"
              desc="Включает использование aikar jvm флагов"
              loading={pending} values={values} setValues={setValues}
            />
            <BooleanSetting
              name="debugging"
              tooltip="Java Debug режим"
              desc="Debug режим для Java. Не рекомендуется включать на общедоступных серверах."
              loading={pending} values={values} setValues={setValues}
            />
            <BooleanSetting
              name="custom_lib_loader"
              tooltip="Кастомный загрузчик библиотек"
              desc="Если включено, баблиотеки будет загружаться автоматически из папки libraries сразу при запуске."
              loading={pending} values={values} setValues={setValues}
            />

            <BooleanSetting
              name="white_list"
              tooltip="Вайт-лист"
              desc="Если включено, сервер будет доступен только отдельно указанным людям или группам. Эта настройка не тоже самое что вайт-лист средствами сервера. Рекомендуется использовать именно этот способ. Выключение удаляет всю настройку доступа. Обратите внимание, доступ к сборке настраивается отдельно, без доступа к сборке человек никак не увидит этот сервер."
              loading={pending} values={values} setValues={setValues}
            />
            <BooleanSetting
              name="show_whitelisted_server"
              tooltip="Отображать ограниченный сервер"
              desc="Если включено, то сервер, внесённый в белый список будет отображаться у всех игроков, однако на сам сервер войти не получится."
              loading={pending} values={values} setValues={setValues}
            />
          </div>
        </div>
      </div>

    </div>

    <div className={s.buttons}>
      <Button
        loading={pending}
        disabled={!is_active}
        className={s.button}
        onClick={() => open(diff_objects(data.environment, values))}
      >Сохранить</Button>
      <Button
        disabled={!is_active || pending}
        className={s.button}
        onClick={() => {
          setValues(data.environment)
          editServerQuery.reset()
        }}
        secondary
        errored
      >Отменить</Button>
      {isErrorEdit && <p className={s.error}>{messageEdit}</p>}
    </div>
  </AnimatedDiv>
}