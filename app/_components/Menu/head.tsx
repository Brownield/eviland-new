'use client'

import { clsx } from 'clsx'
import s from '@/app/_components/Menu/Menu.module.css'
import { Account, Comments, Crown, Info, Progress, ShopBag } from '@/app/assets'
import React, { RefObject, useRef } from 'react'
import Link from 'next/link'
import { useOnClickOutside } from '@/app/lib/hooks'
import { Home } from '@/app/assets/svg/Home'
import { Servers } from '@/app/assets/svg/Servers'

export const HeadMenu = ({ active, classes, setActive, clickRef }: {
  active: boolean,
  classes: string,
  clickRef: RefObject<any>,
  setActive: (b: boolean) => void
}) => {

  const menuRef = useRef<HTMLDivElement>(null)

  useOnClickOutside([ menuRef, clickRef ], () => setActive(false), 'mouseup')

  return (
    <div
      ref={menuRef}
      className={clsx([ s.headBlocks, active && [ classes, s.enterHeadAnimation ] ])}
      style={{ display: (active ? 'flex' : 'none') }}
    >
      <div className={s.headMenuContent}>
        <div className={s.wrapperHeadBlocks}>
          <CardHead
            path="/" title="Главная" subtitle="На главную страницу" icon={<Home />}
            handler={setActive}
          />
          <CardHead
            path="/mod-packs" title="Наши сборки" subtitle="У нас есть где развлечься" icon={<Servers />}
            handler={setActive}
          />
          <CardHead
            path="/rules" title="Политика" subtitle="Все наши положения и правила" icon={<Progress />}
            handler={setActive}
          />
          <CardHead
            path="/shop" title="Магазин" subtitle="Можно купить блоки и наборы предметов" icon={<ShopBag />}
            handler={setActive}
          />
          <CardHead
            path="/shop" title="Привилегии" subtitle="Покупка игровых возможностей" icon={<Crown />}
            handler={setActive}
          />
          <CardHead
            path="/staff" title="Команда проекта" subtitle="О тех, кто создаёт ваш мир" icon={<Account />}
            handler={setActive}
          />
          <CardHead
            path="/contacts" title="Поддержка" subtitle="Помогаем, как можем :D" icon={<Comments />}
            handler={setActive}
          />
          <CardHead
            path="/guides" title="Гайды" subtitle="Расскажем, как играть правильно" icon={<Info />}
            handler={setActive}
          />
        </div>
      </div>
    </div>
  )
}

interface PropsCard {
  path: string,
  title: string,
  subtitle: string,
  icon: React.ReactNode,
  handler: (newValue: boolean) => void,
}

const CardHead = ({ path, title, subtitle, icon, handler }: PropsCard) => {
  return (
    <div onClick={() => handler(false)}>
      <Link className={s.card} href={path}>
        <div className={s.iconBlock}>{icon}</div>
        <div className={s.texts}>
          <h4>{title}</h4>
          <p>{subtitle}</p>
        </div>
      </Link>
    </div>
  )
}