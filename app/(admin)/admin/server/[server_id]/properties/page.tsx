'use client'

import { useEffect, useState } from 'react'
import { BooleanSetting } from '@/app/(admin)/admin/server/[server_id]/_components/BooleanSetting'

import s from './page.module.css'
import { Button } from '@/app/_components/Button'
import { diff_objects } from '@/app/lib/misc/diff_objects'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { editPropertiesQuery, getPropertiesQuery } from '@/app/(admin)/admin/server/[server_id]/properties/model'
import { StringSetting } from '@/app/(admin)/admin/server/[server_id]/_components/StringSetting'
import { SelectSetting } from '../_components/SelectSetting'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function PropertiesPage({ params }: { params: { server_id: number } }) {

  const { start: get, data } = useUnit(getPropertiesQuery)
  const { start: edit, pending } = useUnit(editPropertiesQuery)
  const { isError, message } = useQueryError(editPropertiesQuery)

  useEffect(() => {
    get(params.server_id)
    return () => {
      getPropertiesQuery.reset()
      editPropertiesQuery.reset()
    }
  }, [ params, get ])

  const [ values, setValues ] = useState<Record<string, any>>({})

  useEffect(() => {
    if (data) setValues(data.properties)
  }, [ data ])

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите изменить свойства сервера? Некоторые параметры прямо влияют на работоспособность
      сервера.
      Также обратите внимание, чтобы любые изменения вступили в силу, сервер необходимо перезагрузить.</p>,
    onAccept: val => edit({ server_id: params.server_id, data: val }),
    onDecline: editPropertiesQuery.reset,
    acceptName: 'Да, я знаю что делаю'
  })

  const is_active = values && data && JSON.stringify(values) !== JSON.stringify(data.properties)

  return data && (
    <AnimatedDiv className={s.overlay}>
      <h3>Свойства сервера {data.name} {data.postfix}</h3>

      <p className={s.desc}>Эти настройки копируют файл server.properties. Пожалуйста, прочтите описание свойства,
        прежде чем его изменять. Изменяйте только если знаете что делаете.</p>

      <div className={s.mainWrapper}>

        <div className={s.contentWrapper}>
          <SelectSetting
            name="difficulty"
            tooltip="Уровень сложности"
            desc={'Устанавливает уровень сложности игры. Влияет на количество звспавненных мобов, на скорость траты еды и тп.'}
            options={[
              { name: 'Мирно', value: 1 },
              { name: 'Легко', value: 2 },
              { name: 'Нормально', value: 3 },
              { name: 'Сложно', value: 4 }
            ]}
            loading={pending} values={values} setValues={setValues}
          />

          <SelectSetting
            name="gamemode"
            tooltip="Стандартный режим игры"
            desc={'Устанавливает режим игры по умолчанию'}
            options={[
              { name: 'Выживание', value: 1 },
              { name: 'Креатив', value: 2 },
              { name: 'Приключение', value: 3 },
              { name: 'Зритель', value: 4 }
            ]}
            loading={pending} values={values} setValues={setValues}
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="level_seed"
            tooltip="Seed мира"
            placeholder="Сид генерации мира"
            desc="Сиды мира - подготовленный шаблон генерации мира. Мир сгенерируется по необходимому сиду, если это нужно, и будет одинаковый при любой перегенерации."
          />
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="level_name"
            tooltip="Название папки мира"
            placeholder="Имя папки мира и его папки. Например: world"
            desc="Чаще всего это world. Не нужно менять без резкой необходимости. Спец символы необходимо экранировать."
          />
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="level_type"
            tooltip="Название генератора мира"
            placeholder="Название шаблона генерации. См. подсказку"
            desc={'DEFAULT - стандартная генерация\nFLAT - плоский мир без настройки\nLARGEBIOMES - тип большие биомы\nAMPLIFIED - мир с высокими горами'}
          />

          <SelectSetting
            name="op_permission_level"
            tooltip="Уровень прав оператора"
            desc={'Устанавливает уровень прав игрока оператора (OP)\nУровень 0 - права обычного игрока\nУровень 1 - можно обойти spawn protection защиту\nУровень 2 - можно использовать больше команд (также можно использовать командный блок (если включено))\nУровень 3 - можно использовать больше команд (уровень совместной игры)\nУровень 4 - полный уровень доступа (уровень консоли)'}
            options={[
              { name: 'Уровень 0', value: 1 },
              { name: 'Уровень 1', value: 2 },
              { name: 'Уровень 2', value: 3 },
              { name: 'Уровень 3', value: 4 },
              { name: 'Уровень 4', value: 5 }
            ]}
            loading={pending} values={values} setValues={setValues}
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="view_distance"
            tooltip="Дистанция прогрузки чанков"
            placeholder="От 3 до 32"
            desc="Количество чанков в каждую сторону от игрока (радиус), которые будет прогружать сервер"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="max_world_size"
            tooltip="Максимальный размер мира"
            placeholder="Радиус размера мира"
            desc="Выражено в виде радиуса. Установка значения в 1000 сделает мир размером 2000х2000 блоков."
          />

          <StringSetting
            type="number"
            loading={pending}
            values={values}
            setValues={setValues}
            name="rate_limit"
            tooltip="Пакеты, которые отправятся до кика игрока"
            placeholder="Меняйте только если знаете зачем"
            desc={'Только для 1.16.5 и выше'}
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="text_filtering_config"
            tooltip="Ссылка на ресурс фильтрации чата и книг"
            placeholder="Фильтрация чата и книг"
            desc={'Только для 1.16.5 и выше'}
          />
        </div>

        <div className={s.contentWrapper}>
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="max_build_height"
            tooltip="Максимальная высота для строительства"
            placeholder="Не более 256"
            desc="Максимальная высота для строительства (До версии 1.17). Не более 256 блоков."
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="spawn_protection"
            tooltip="Радиус защиты спавна"
            placeholder="0, чтобы отключить"
            desc="Определяет длину стороны квадратной зоны защиты спавна как 2х+1. Установка этого значения в 0 отключает защиту от появления. Значение 1 защищает квадрат 3х3 с центром в точке спавна. 2 защищает 5х5, 3 защищает 7х7 и т.д."
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="player_idle_timeout"
            tooltip="Время кика за AFK в минутах"
            placeholder="0, чтобы отключить функцию"
            desc="Обратите внимание, эта настройка может конфликтовать с некоторыми плагинами и модами. Установите 0, чтобы отключить"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="max_tick_time"
            tooltip="Максимальное время 1 тика"
            placeholder="Число, в миллисекундах"
            desc="Максимальное количество миллисекунд, которое может занять 1 тик сервера. Например 60000 - это 60 секунд, когда нормальный показатель 0.05 секунд на 1 тик. Сервер принудительно отключится, если 1 тик займёт больше этого значения. Можно установить -1 для отключения защиты. (От 1.10 и выше)"
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            type="number"
            name="network_compression_threshold"
            tooltip="Степень сжатия пакетов"
            placeholder="Рекомендуется, не менее 64"
            desc="Чем меньше число - тем сильнее сжатие. Спецификация Ethernet требует пакеты не менее 64 байт, сервер будет дополнять более мелкие пакеты пустыми данными, по этому значение ниже 64 не рекомендуется. Поставьте -1 для отключения сжатия. Поставьте 0, чтобы сжимать всё."
          />

          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="resource_pack"
            tooltip="Ссылка на ресурс пак"
            placeholder="URI для скачивание пакета ресурсов"
            desc={'Обратите внимание, что (в некоторых версиях до 1.15.2) символы ":" и "=" должны экранироваться обратной косой чертой (\\), например http\\://somedomain.com/somepack.zip?someparam\\=somevalue\n\nРазмер файла пакета ресурсов не может превышать 250 Мбайт (до 1.18: 100 Мбайт) (до 1.15: 50 Мбайт).'}
          />
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="resource_pack_sha1"
            tooltip="SHA1 хеш пакета ресурсов"
            placeholder="Хеш для проверки целостности ресурсов"
            desc={'Рекомендуется указать, если используется пакет ресурсов. Параметр увеличивает безопасность (Начиная с версии 1.10)'}
          />
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="generator_settings"
            tooltip="JSON настройка генератора"
            placeholder="Шаблон генерации в формате JSON"
            desc={'Обратите внимание, символ ":" необходимо экранировать "\\"'}
          />
          <StringSetting
            loading={pending}
            values={values}
            setValues={setValues}
            name="entity_broadcast_range_percentage"
            tooltip="Дистанция рендера энтити для клиента"
            placeholder="Дистанция рендера частиц"
            desc={'Только для 1.16.5 и выше'}
          />

          <SelectSetting
            name="function_permission_level"
            tooltip="Уровень прав функций"
            desc={'Устанавливает уровень прав функций скриптов\nУровень 0 - права обычного игрока\nУровень 1 - можно обойти spawn protection защиту\nУровень 2 - можно использовать больше команд (также можно использовать командный блок (если включено))\nУровень 3 - можно использовать больше команд (уровень совместной игры)\nУровень 4 - полный уровень доступа (уровень консоли)'}
            options={[
              { name: 'Уровень 0', value: 1 },
              { name: 'Уровень 1', value: 2 },
              { name: 'Уровень 2', value: 3 },
              { name: 'Уровень 3', value: 4 },
              { name: 'Уровень 4', value: 5 }
            ]}
            loading={pending} values={values} setValues={setValues}
          />
        </div>

        <div className={s.booleanWrapper}>
          <BooleanSetting
            name="security_access_staff"
            tooltip="Подтверждение входа для администрации"
            desc="Если включено, при каждом входе на сервер будет проситься доп. пароль. Без его ввода двигаться запрещено. Не используется для серверов в разработке."
            loading={pending} values={values} setValues={setValues}
          />

          <BooleanSetting
            name="online_mode"
            tooltip="Online Mode"
            desc="Настройка типа авторизации. Обратите внимание, изменение этого параметра приводит к десинхронизации UUID. После изменения параметра необходима очистка мира и данных."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="generate_structures"
            tooltip="Генерация структур"
            desc="Допускать ли генерацию структур (деревни, данжи)"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="pvp"
            tooltip="Разрешить PVP"
            desc="Если выключено, PVP будет недоступно на всём сервере"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="allow_nether"
            tooltip="Включить ад"
            desc="Если выключено, ад не будет доступен во всей игре"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="spawn_animals"
            tooltip="Спавн мирных сущностей"
            desc="Допускать спавн мирных животных\сущностей"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="spawn_npcs"
            tooltip="Спавн NPC"
            desc="Допускать ли спавн NPC. NPC - мирные сущности, имеющие модель игрока или жителя."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="spawn_monsters"
            tooltip="Спавн монстров"
            desc="Допускать ли спавн недружелюбных сущностей (Зомби, скелеты, криперы)"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="allow_flight"
            tooltip="Разрешить полёт"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enable_command_block"
            tooltip="Разрешить командный блок"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="hardcore"
            tooltip="Хардкор режим"
            desc="Режим игры при котором у игроков есть лишь одна жизнь (но все сердца). Если игрок умрёт, он не сможет начать игру снова."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="force_gamemode"
            tooltip="Переопределение Gamemode"
            desc="Если включено, то переопределяет режим игры всех игроков на значение, установленное в gamemode."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="snooper_enabled"
            tooltip="Отправка данных отслеживания"
            desc="Отправка данных отслеживания на https://snoop.minecraft.net (До версии 1.18)"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="white_list"
            tooltip="Включить Whitelist"
            desc="Whitelist разрешает вход на сервер только определённым игрокам, указанным в файле конфигурации листа. Обратите внимание, операторы (OP) автоматически пропускаются на сервер."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="debug"
            tooltip="Включить Debug режим"
            desc="Если включено, в консоль будет сообщаться более подробная информация о работе сервера."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enable_rcon"
            tooltip="Включить RCON"
            desc="RCON - специальный протокол передачи информации, для реализации функции удалённой консоли сервера. Не рекомендуется, так как имеет проблемы безопасности."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enable_query"
            tooltip="Включить Query"
            desc="Если включено, то сервер будет отдавать больше информации на внешние запросы. Не рекомендуется, так как может раскрывать некоторую конфиденциальную информацию. Требует определённые ресурсы."
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="prevent_proxy_connections"
            tooltip="Предотвращение использования Proxy"
            desc="Если ISP/AS отправленные с сервера игры и сервера авторизации отличаются, то игрок будет отключен с сервера"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="announce_player_achievements"
            tooltip="Достижения в чат"
            desc="Если включено, в чат будет отправляться информация о полученных игроками достижениях. (До версии 1.12.2, далее заменено игровым правилом announceAdvancements)"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="use_native_transport"
            tooltip="Оптимизация отправки пакетов"
            desc="Оптимизация отправки/получения пакетов Linux (Только для 1.12.2)"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="broadcast_console_to_ops"
            tooltip="Сообщение о получении OP в консоль"
            desc="Только для 1.12.2"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="broadcast_rcon_to_ops"
            tooltip="Сообщение о получении OP в RCON"
            desc="Только для 1.12.2"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enable_jmx_monitoring"
            tooltip="Включить MBeam"
            desc="Только для 1.16.5 и выше"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enable_status"
            tooltip='Отображение "Онлайн" у сервера'
            desc="Только для 1.16.5 и выше"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="enforce_whitelist"
            tooltip="Обновление Whitelist перед киком"
            desc="Только для 1.16.5 и выше"
            loading={pending} values={values} setValues={setValues}
          />
          <BooleanSetting
            name="sync_chunk_writes"
            tooltip="Синхронная запись чанков"
            desc="Только для 1.16.5 и выше"
            loading={pending} values={values} setValues={setValues}
          />
        </div>
      </div>

      <div className={s.buttons}>
        <Button
          disabled={!is_active}
          className={s.button}
          onClick={() => open(diff_objects(data.properties, values))}
        >Сохранить</Button>
        <Button
          disabled={!is_active}
          className={s.button}
          onClick={() => {
            setValues(data.properties)
            editPropertiesQuery.reset()
          }}
          secondary
          errored
        >Отменить</Button>
        {isError && <p className={s.error}>{message}</p>}
      </div>
    </AnimatedDiv>
  )
}