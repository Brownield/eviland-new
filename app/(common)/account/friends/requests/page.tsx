'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { requestsFriendsQuery } from '@/app/(common)/account/friends/requests/model'
import { Avatar } from '@/app/_components/Avatar'
import { Button } from '@/app/_components/Button'
import { acceptFriendQuery, rejectFriendQuery } from '@/app/(common)/account/friends/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function RequestsPage() {

  useLoad(requestsFriendsQuery)

  const { data } = useUnit(requestsFriendsQuery)

  return (
    data && <AnimatedDiv>
      <h3>Заявки в друзья</h3>
      <div className={s.wrapper}>
        {data.list.map((friend: any) => <div key={friend.id} className={s.card}>
          <Avatar
            username={friend.from.username}
            size={85}
            className={s.avatar}
          />
          <div className={s.info}>
            <h3>{friend.from.username}</h3>
            <p><span style={{ color: friend.from.role.color }}>{friend.from.role.name}</span>, с
              нами {friend.from.registered}</p>
            <div className={s.actions}>
              <Button
                className={s.accept} onClick={() => acceptFriendQuery.start(friend.from.username)}
              >Принять</Button>
              <Button
                className={s.reject} onClick={() => rejectFriendQuery.start(friend.from.username)}
              >Отклонить</Button>
            </div>
          </div>
        </div>)}
        {data.count < 1 && <p className={s.zero}>Нет активных заявок</p>}
      </div>
    </AnimatedDiv>
  )
}