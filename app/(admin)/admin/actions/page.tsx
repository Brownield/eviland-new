'use client'

import s from './page.module.css'
import { latestActionsQuery } from '@/app/(admin)/admin/actions/model'
import { useUnit } from 'effector-react'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Avatar } from '@/app/_components/Avatar'
import { useLoad } from '@/app/lib/hooks'

export default function ActionsPage() {

  useLoad(latestActionsQuery)

  const { data } = useUnit(latestActionsQuery)

  return (
    data && <AnimatedDiv>
      <h3>История действий в панели управления</h3>

      <p className={s.desc}>Вы можете просматривать, какие действия выполняли доверенные игроки в панели
        администратора.</p>

      <table className={s.table}>
        <thead>
        <tr>
          <th>Доверенный игрок</th>
          <th>Действие</th>
          <th>Детали</th>
          <th>Время</th>
        </tr>
        </thead>

        {data.list.map((action: any) => (
          <tr key={action.id}>
            <td>
              <div className={s.avatar}>
                <Avatar username={action.user.username} size={25} />
                <p>{action.user.username}</p>
              </div>
            </td>
            <td>{action.alias}</td>
            <td>{action.information}</td>
            <td>{action.time}</td>
          </tr>
        ))}
      </table>
    </AnimatedDiv>
  )
}