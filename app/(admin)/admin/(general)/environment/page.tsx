'use client'

import { useLoad, useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'

import s from './page.module.css'
import { getAdminEnvironmentQuery } from './model'
import { Property } from '@/app/_components/Property'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function EnvironmentPage() {

  useLoad(getAdminEnvironmentQuery)

  const { data } = useUnit(getAdminEnvironmentQuery)
  const { isError } = useQueryError(getAdminEnvironmentQuery)

  return (
    data && !isError && <AnimatedDiv>
      <h3>Переменные проекта</h3>

      <p className={s.desc}>Окружение показывает установленные модули, версии и системы. Информация нужна для проверки
        работоспособности разных систем.</p>

      <div className={s.systems}>
        <div>
          <h3>Информация о системе</h3>
          <Property
            title="Версия установленного PHP"
            value={data.system.php}
          />
          <Property
            title="Аптайм системы"
            value={data.system.uptime}
          />
          <Property
            title="Система"
            value={data.system.name}
          />
          <Property
            title="Имя узла"
            value={data.system.node}
          />
          <Property
            title="Имя релиза"
            value={data.system.release}
          />
          <Property
            title="Версия"
            value={data.system.version}
          />
          <Property
            title="Архитектура"
            value={data.system.arc}
          />
          <Property
            title="Имя процессора"
            value={data.system.proc.name}
          />
          <Property
            title="Частота процессора"
            value={data.system.proc.mhz}
          />
          <Property
            title="Ядра процессора"
            value={data.system.proc.cores}
          />
          <Property
            title="Свободно места на диске"
            value={data.system.diskFreeSpace}
          />
          <Property
            title="Использование диска"
            value={data.system.diskUsedSpace}
          />
        </div>
        <div>
          <h3>Mysql информация</h3>
          <Property
            title="Версия"
            value={data.mysql.version}
          />
          <Property
            title="Аптайм"
            value={data.mysql.uptime}
          />
          <Property
            title="Отправленный трафик"
            value={data.mysql.sent}
          />
          <Property
            title="Принятый"
            value={data.mysql.received}
          />
          <Property
            title="Вес всех баз"
            value={data.mysql.size}
          />
        </div>
      </div>
    </AnimatedDiv>
  )
}