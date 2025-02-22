'use client'

import s from './page.module.css'

import React, { Fragment, useEffect } from 'react'
import { Property } from '@/app/_components/Property'
import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { Avatar } from '@/app/_components/Avatar'
import Link from 'next/link'
import { Tip } from '@/app/_components/Tip'
import { Info } from '@/app/assets'
import { changeUserPasswordQuery, getAdminUserInfoQuery } from '@/app/(admin)/admin/user/[username]/(common)/model'
import { byteSize } from '@/app/lib/string/byteSize'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { openChangeCoinsModal } from '@/app/(admin)/_modals/ChangeCoins/model'

export default function UserPage({ params }: { params: { username: string } }) {

  const { access } = useUnit($commonAdmin)
  const { start: get, data } = useUnit(getAdminUserInfoQuery)

  useEffect(() => {
    if (params.username) get(params.username)
  }, [ params ])

  const { start: changePassword, data: changePasswordData } = useUnit(changeUserPasswordQuery)
  const { isError, message } = useQueryError(changeUserPasswordQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите поменять пароль пользователю? <br /><br />Новый пароль будет выслан на почту
      пользователя, а
      все активные сессии прекращены</p>,
    onAccept: id => changePassword(id)
  })

  const openCoins = useUnit(openChangeCoinsModal)

  return (
    data && <AnimatedDiv className={s.overlay}>
      <div>
        <h3>Информация об игроке {data.username}</h3>
        <div className={s.params}>
          <Property
            title="Баланс монет"
            value={<>{data.coins} {access.can_wallet_manage ? <span
              onClick={() => openCoins(data.id)}
              className={s.manage}
            >(Управление)</span> : null}</>}
          />
          {data.values.map((value: any) => (
            <Property
              key={value.title}
              title={value.title}
              value={value.value}
            />
          ))}
        </div>
        <h3>Реферальная система</h3>
        <div className={s.params}>
          {data.referral.from ? <div>
            <Property
              title="Приглашён игроком"
              value={<>
                <Avatar username={data.referral.from.username} isNickname={true} />
                <Link
                  href={'/admin/user/' + data.referral.from.username}
                  className={s.link}
                >(Управление)</Link>
              </>}
            />
          </div> : null}
          <Property
            title="Количество приглашённых игроков"
            value={data.referral.count}
          />
          <Property
            title="Реферальный код"
            value={data.referral.code}
          />
        </div>
      </div>
      <div>
        <h3>Возможные твинк-аккаунты</h3>

        <div className={s.twinks}>
          {data.twinks.map((user: any) => (
            <div className={s.twink} key={user.id}>
              <Avatar className={s.twinkAvatar} size={35} username={user.username} />
              <Link href={'/admin/user/' + user.username}>{user.username}</Link>
            </div>
          ))}
        </div>

        <h3 className={s.title}>Ближайшие игроки</h3>

        <div className={s.nears}>
          {data.near.map((near: any) => (
            <div key={near.user.id + near.server} className={s.near}>
              <Avatar className={s.avatar} username={near.user.username} size={50} />
              <h3>{near.user.username} <Tip
                content={<div>
                  <p>Сервер: {near.server}</p>
                  <p>Встретились: {near.first_meeting}</p>
                  <p>Обновлено: {near.last_meeting}</p>
                  <p>Общее время: {near.time}</p>
                </div>}
                config={{ placement: 'top' }}
              >
                {ref => <div ref={ref} className={s.info}><Info /></div>}
              </Tip></h3>
            </div>
          ))}
        </div>
        {data.hardware ? <>
          <h3>Оборудование</h3>

          {data.hardware.map((system: any) => (
            <Fragment key={system.id}>
              <h4 className={s.systemTitle}>Система с {system.os_distro}</h4>
              <Property
                title="Время создания записи"
                value={system.created_time}
              />
              <Property
                title="Время последнего обновления"
                value={system.updated_time}
              />
              <Property
                title="Производитель CPU"
                value={system.cpu_manufacturer}
              />
              <Property
                title="Модель CPU"
                value={system.cpu_brand}
              />
              <Property
                title="Ядра"
                value={system.cpu_physicalCores + ' ядер / ' + system.cpu_cores + ' потоков'}
              />
              <Property
                title="Производитель платы"
                value={system.baseboard_manufacturer}
              />
              <Property
                title="Модель платы"
                value={system.baseboard_model}
              />
              <Property
                title="Имеет аккумулятор"
                value={system.hasBattery ? 'Да' : 'Нет'}
              />
              <Property
                title="Производитель системы"
                value={system.system_manufacturer}
              />
              <Property
                title="Модель системы"
                value={system.system_modal}
              />
              <Property
                title="ОЗУ"
                value={byteSize(system.memory_total) + ' / ' + byteSize(system.memory_swaptotal) + ' swap'}
              />

              {system.gpus.map((gpu: any, i: number) => (
                <Fragment key={gpu.name}>
                  <Property
                    title={'Видеокарта ' + (i + 1)}
                    value={gpu.name}
                  />

                  <Property
                    title={'Видеодрайвер ' + (i + 1)}
                    value={gpu.driverVersion}
                  />

                  <Property
                    title={'Видеопамять ' + (i + 1)}
                    value={byteSize(gpu.vram * 1024 * 1024)}
                  />
                </Fragment>
              ))}
            </Fragment>
          ))}
        </> : null}
        <h3>Безопасность</h3>
        <Property
          title="Пароль"
          value={'Изменён ' + data.secure.password.changed}
        />
        <Property
          title="2FA"
          value={data.secure['2fa'].enabled ? 'Подключено' : 'Не подключено'}
        />
        {data.secure['2fa'].enabled && access.adminUserInfo & 4 ? <Property
          title="Активный код 2FA"
          value={data.secure['2fa'].code}
        /> : null}
        {data.secure['2fa'].enabled && access.adminUserInfo & 4 ? <Property
          title="Коды восстановления 2FA"
          value={data.secure['2fa'].recovery}
        /> : null}
        {access.can_change_password && <div>
          <p onClick={() => open(data.id)} className={s.changePass}>Изменить пароль</p>
          {changePasswordData ? <p className={s.success}>Пароль успешно изменён</p> : null}
          {isError ? <p className={s.error}>{message}</p> : null}
        </div>}
      </div>
    </AnimatedDiv>
  )
}