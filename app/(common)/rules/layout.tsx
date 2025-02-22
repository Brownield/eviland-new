import React from 'react'

import s from './layout.module.css'
import { ActiveLink } from '@/app/_components/ActiveLink'

export default function CommonLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={s.wrapper}>
      <div className={s.menuLeft}>
        <nav className={s.menu}>
          <h3>Свод правил</h3>

          <ActiveLink activeClassName={s.active} href="/rules" end={true}><span>Игровые правила</span></ActiveLink>
          <ActiveLink activeClassName={s.active} href="/rules/finance"><span>Финансовая политика</span></ActiveLink>
          <ActiveLink activeClassName={s.active} href="/rules/secure"><span>Защита информации</span></ActiveLink>
          <ActiveLink activeClassName={s.active} href="/rules/offer"><span>Публичная оферта</span></ActiveLink>
        </nav>
      </div>
      <div className={s.content}>{children}</div>
    </div>
  )
}
