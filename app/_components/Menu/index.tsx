'use client'

import { useRef } from 'react'

import s from './Menu.module.css'

import { AccountMenu } from '@/app/_components/AccountMenu'
import { ActiveLink } from '@/app/_components/ActiveLink'
import { Button } from '@/app/_components/Button'
import { GroupsMenu } from '@/app/_components/GroupsMenu'
import SafeHydrate from '@/app/_components/SafeHydrate'
import { $common } from '@/app/model'
import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import { useRouter } from 'next/navigation'

interface Props {
  className?: string
}

export const Menu = ({ className }: Props) => {

  const router = useRouter()

  const { session } = useUnit($common)

  const titleRef = useRef<HTMLHeadingElement>(null)

  return (
    <>
      <header className={clsx(s.nav, className)}>

        <nav className={s.contentMenu}>
          <h1
            onClick={() => router.push('/')}
            ref={titleRef}
            className={s.mainTitle}
          >Eviland</h1>

          <div className={s.links}>
            <ActiveLink activeClassName={s.active} className={s.link} end href="/">Главная</ActiveLink>
            <ActiveLink activeClassName={s.active} className={s.link} href="/rules">Правила</ActiveLink>
            <ActiveLink activeClassName={s.active} className={s.link} href="/mod-packs">Наши сборки</ActiveLink>

            <GroupsMenu />

            {/* <ActiveLink activeClassName={s.active} className={s.link} href="/shop">Магазин</ActiveLink> */}
            <ActiveLink activeClassName={s.active} className={s.link} href="/launcher">Начать играть</ActiveLink>
          </div>

          <SafeHydrate>
            {session ? <AccountMenu /> : (
              <div className={s.accountActions}>
                <Button safe href="/login" className={s.btn}>Войти</Button>
                <Button safe href="/register" className={s.btn}>Регистрация</Button>
              </div>
            )}
          </SafeHydrate>
        </nav>

      </header>
    </>
  )
}