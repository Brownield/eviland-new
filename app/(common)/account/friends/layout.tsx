'use client'

import { ReactNode } from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'

import s from './layout.module.css'

export default function FriendsLayout({ children }: { children: ReactNode }) {

  const { session } = useUnit($common)

  return <>
    <ContextMenu
      points={[
        {
          path: '/account/friends',
          name: <>Друзья {session.tips.friends.suggestions > 0 &&
            <div className={s.tip}>{session.tips.friends.suggestions}</div>}</>,
          end: true
        },
        {
          path: '/account/friends/requests',
          name: <>Заявки {session.tips.friends.requests > 0 &&
            <div className={s.tip}>{session.tips.friends.requests}</div>}</>
        },
        {
          path: '/account/friends/sent',
          name: 'Отправленные'
        }
      ]}
    />

    {children}
  </>
}