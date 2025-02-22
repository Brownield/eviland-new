'use client'

import { useUnit } from 'effector-react'
import { useConfirmModal } from '@/app/lib/hooks'
import { Trash } from '@/app/assets'
import { Button } from '@/app/_components/Button'

import s from './page.module.css'
import { deleteRightQuery, getRightsUserQuery } from '@/app/(admin)/admin/user/[username]/rights/model'
import { useEffect } from 'react'
import { openAddAccessRightModal } from '@/app/(admin)/_modals/AddAccessRight/model'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function RightsPage({ params }: { params: { username: string } }) {

  const openAddModal = useUnit(openAddAccessRightModal)

  const { start: get, data } = useUnit(getRightsUserQuery)
  const { start: deleteRight, pending } = useUnit(deleteRightQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены что хотите удалить данное право у пользователя?</p>,
    onAccept: id => deleteRight(id)
  })

  useEffect(() => {
    get(params.username)
  }, [ params ])

  return (
    data && <AnimatedDiv className={s.container}>
      <div>
        <h3>Личные права доступа {data.username}</h3>

        {data.list.filter((r: any) => !r.affair_group).map((right: any) => (
          <div key={right.id} className={s.rightCard}>
            <div>
              <div>
                <p className={s.name}>{right.name}</p>
              </div>
              <div className={s.subInfo}>
                {right.is_allowed ? <p className={s.allowed}>Разрешено</p> : <p className={s.disallowed}>Запрещено</p>}
                <p>, сборка {right.mod_pack ? right.mod_pack?.name : 'не указана'}</p>
              </div>
            </div>
            {!pending && <div onClick={() => open(right.id)} className={s.action}>
              <Trash />
            </div>}
          </div>
        ))}

        {data.list.filter((r: any) => !r.affair_group)?.length < 1 && <p>У пользователя нет прав</p>}

        <Button
          className={s.button}
          onClick={() => openAddModal(data.user_id)}
        >
          Добавить
        </Button>

      </div>
      <div>

        <h3>Унаследовано</h3>

        {data.list.filter((r: any) => r.affair_group).map((right: any) => (
          <div key={right.id} className={clsx(s.rightCard, s.groupRight)}>
            <div>
              <div>
                <p className={s.name}>{right.name}</p>
              </div>
              <div className={s.subInfo}>
                {right.is_allowed ? <p className={s.allowed}>Разрешено</p> : <p className={s.disallowed}>Запрещено</p>}
                <p>, сборка {right.mod_pack ? right.mod_pack?.name : 'не указана'}</p>
                <p>, от <span style={{ color: right.affair_group.color }}>{right.affair_group.name}</span></p>
              </div>
            </div>
          </div>
        ))}

        <p className={s.mainDesc}>Для изменения этих прав перейдите в настройки групп. Права с нулевым значением
          всегда приоритетнее, поэтому чтобы забрать у конкретного человека унаследованное право, вы можете
          добавить его в личные, указав флаг {'"'}запрещено{'"'}.</p>

      </div>
    </AnimatedDiv>
  )
}