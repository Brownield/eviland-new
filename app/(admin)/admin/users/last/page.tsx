'use client'

import { useUnit } from 'effector-react'
import { getLastRegistersQuery } from '@/app/(admin)/admin/users/last/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Avatar } from '@/app/_components/Avatar'
import Link from 'next/link'

import s from './page.module.css'
import { useLoad } from '@/app/lib/hooks'

export default function LastRegistersPage() {

  useLoad(getLastRegistersQuery)

  const { data } = useUnit(getLastRegistersQuery)

  return (
    data && <AnimatedDiv>
      <h3>Последние зарегистрировавшиеся игроки</h3>

      <p className={s.desc}>Список последних зарегистрировавшихся пользователей. Нажмите на ник игрока, чтобы посмотреть
        полную информацию.</p>

      <div className={s.wrapperLastRegs}>
        {data.list.map((user: any) => (
          <div className={s.cardUserReg} key={user.id}>
            <Avatar
              username={user.username}
              size={30}
            />
            <Link className={s.infoRegUser} href={'/admin/user/' + user.username}>
              <h3 className={s.name}>{user.username}</h3>
              <p className={s.time}>{user.country}, {user.time}</p>
            </Link>
          </div>
        ))}
      </div>
    </AnimatedDiv>
  )
}