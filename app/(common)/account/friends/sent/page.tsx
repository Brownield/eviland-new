'use client'

import { Close } from '@/app/assets'
import { Avatar } from '@/app/_components/Avatar'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { sentFriendsQuery } from '@/app/(common)/account/friends/sent/model'
import { rejectFriendQuery } from '@/app/(common)/account/friends/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function SentPage() {

  useLoad(sentFriendsQuery)

  const { data } = useUnit(sentFriendsQuery)

  return (
    data && <AnimatedDiv>
      <h3>Исходящие заявки</h3>
      {data.list.length > 0 ? (
        <div className={s.container}>
          {data.list.map((request: any) => (
            <div className={s.card} key={request.to.username}>
              <Avatar size={60} className={s.avatar} username={request.to.username} />
              <div>
                <h3>{request.to.username}</h3>
                <p style={{ color: request.to.role.color }} className={s.role}>{request.to.role.displayName}</p>
              </div>
              <div
                title="Отменить запрос" onClick={() => rejectFriendQuery.start(request.to.username)} className={s.icon}
              >
                <Close />
              </div>
            </div>
          ))}
        </div>
      ) : <p className={s.missing}>Нет исходящих заявок</p>}
    </AnimatedDiv>
  )
}