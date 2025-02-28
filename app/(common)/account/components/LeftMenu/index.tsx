'use client'

import s from './LeftMenu.module.css'

import { SearchBlock } from '@/app/(common)/account/components/SearchBlock'
import { ActiveLink } from '@/app/_components/ActiveLink'
import {
  Account,
  Exchanges,
  ExternalLink,
  Profile,
  Referals,
  Settings,
  Skins,
  Voting
} from '@/app/assets'
import { $common } from '@/app/model'
import { useUnit } from 'effector-react'

export const AccountTemplateMenu = () => {

  const { session } = useUnit($common)

  return (
    <aside className={s.menu}>
      <nav className={s.list}>

        <ActiveLink end activeClassName={s.active} href="/account"><Account /> Аккаунт</ActiveLink>
        
        <ActiveLink activeClassName={s.active} href="/account/skin"><Skins /> Скин и плащ</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/account/economy"><Exchanges /> Валюты</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/account/referals"><Referals /> Рефералы</ActiveLink>

        <ActiveLink activeClassName={s.active} href="/account/voting"><Voting /> Голосования</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/account/settings"><Settings /> Настройки</ActiveLink>
        <ActiveLink activeClassName={s.active} href={'/profile/' + session.username}><Profile /> Мой
          профиль <ExternalLink className={s.external} /></ActiveLink>
      </nav>

      <SearchBlock />

    </aside>
  )
}