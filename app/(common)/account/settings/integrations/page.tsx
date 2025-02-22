'use client'

import s from './page.module.css'
import { openSubWindow } from '@/app/lib/misc/openSubWindow'
import { useConfirmModal, useLoad } from '@/app/lib/hooks'
import { Close, VK } from '@/app/assets'
import { useUnit } from 'effector-react'
import {
  integrationDeleteQuery,
  integrationsQuery,
  integrationWaitQuery
} from '@/app/(common)/account/settings/integrations/model'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function IntegrationsPage() {

  useLoad(integrationsQuery)

  const { data } = useUnit(integrationsQuery)

  const integrateVK = () => {
    openSubWindow(data.vk.link, 690, 410, 'vkAuth')
    integrationWaitQuery.start()
  }

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите отвязать Discord от аккаунта? <br /><br /> Вы будете удалены из Discord сервера.
    </p>,
    onAccept: id => integrationDeleteQuery.start(id)
  })

  return (
    data && <AnimatedDiv>
      <h3 className={s.title}>ВКонтакте</h3>
      <p className={s.desc}>Вы можете связать ваш аккаунт со страницей ВКонтакте, это позволит управлять аккаунтом и
        добавит безопасности.</p>
      {!data.vk.enabled ? <div onClick={integrateVK} className={s.wrapper}>
        <VK />
        <p>Привязать</p>
      </div> : data.vk.pages.map((user: any) => (
        <div key={user.id} className={s.card}>
          <a className={s.info} href={user.link} target="_Blank" rel="noreferrer">
            <img alt={clsx(user.name, user.surname)} src={user.photo} />
            <span>{clsx(user.name, user.surname)}</span>
          </a>
          <div onClick={() => integrationDeleteQuery.start(user.id)} className={s.icon}>
            <Close />
          </div>
        </div>
      ))}
      <h3 className={s.title}>Discord</h3>
      <p className={s.desc}>Вы можете связать Discord аккаунт с игровым аккаунтом для использования дискорд сервера и
        других функций</p>
      {!data.ds.enabled ? (
        <p className={s.disText}>Для связи с Discord <a href="https://ds.elician.ru" target="_Blank" rel="noreferrer">войдите
          на сервер</a> и следуйте инструкциям</p>
      ) : data.ds.pages.map((user: any) => (
        <div key={user.id} className={s.card}>
          <div className={s.info}>
            <img alt={user.nickname} src={user.photo} />
            <span>{user.nickname}</span>
          </div>
          <div onClick={() => open(user.id)} className={s.icon}>
            <Close />
          </div>
        </div>
      ))}
    </AnimatedDiv>
  )
}