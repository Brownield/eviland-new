'use client'

import s from './page.module.css'
import { CheckBox } from '@/app/_components/CheckBox'
import { useUnit } from 'effector-react'
import { notificationsQuery, notificationsUpdateQuery } from '@/app/(common)/account/settings/notifications/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function NotifyPage() {

  useLoad(notificationsQuery)

  const { data } = useUnit(notificationsQuery)

  return (
    data && <AnimatedDiv>
      <h3>Управление уведомлениями</h3>
      <p className={s.desc}>Вы можете детально настроить, как хотите получать уведомления.</p>
      <p className={s.desc}>Уведомления отправляются по уровням. Например, уведомления не продолжат отправляться, если
        вы в игре и получение игровых уведомлений включено.</p>
      <div>
        <div className={s.section} style={{ alignItems: 'flex-start' }}>
          <p>Название</p>
          <div className={s.checkboxes}>
            <div className={s.enables}>
              {data.keys.map((key: string, ix: number) => <p key={ix} className={s.title}>{key}</p>)}
            </div>
          </div>
        </div>
        {data.settings.map((setting: any) => <div key={setting.id} className={s.section}>
          <p>{setting.name}</p>
          <div className={s.checkboxes}>
            <div className={s.enables}>
              {setting.levers.map((lever: any) => <CheckBox
                key={setting.id + lever.type}
                value={lever.value}
                onChange={() => notificationsUpdateQuery.start({ id: setting.id, type: lever.type })}
                disablePadding
              />)}
            </div>
          </div>
        </div>)}
      </div>
    </AnimatedDiv>
  )
}