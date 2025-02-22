'use client'

import { useConfirmModal, useQueryError } from '@/app/lib/hooks'
import { Close } from '@/app/assets'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { deleteServerRightQuery, getServerAccessQuery } from '@/app/(admin)/admin/server/[server_id]/access/model'
import { Button } from '@/app/_components/Button'
import { useEffect } from 'react'
import { openGiveServerAccessModal } from '@/app/(admin)/_modals/GiveServerAccess/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function AccessPage({ params }: { params: { server_id: number } }) {

  const { start: get, data } = useUnit(getServerAccessQuery)
  const { isError, message } = useQueryError(getServerAccessQuery)

  useEffect(() => {
    get(params.server_id)

    return () => getServerAccessQuery.reset()
  }, [ get, params ])

  if (isError) return <p>{message}</p>

  return (
    data && (
      <AnimatedDiv className={s.overlay}>
        <div>
          <h3>Кому разрешено</h3>
          <p className={s.desc}>Здесь люди или группы, у которых есть доступ ко входу на сервер.</p>

          <RightsWrapper
            type={true} server_id={data.server_id} arr={data.allowed}
          />
        </div>
        <div>
          <h3>Кому запрещено</h3>
          <p className={s.desc}>Здесь люди или группы, которым доступ запрещён. Этот список приоритетнее
            разрешённого.</p>

          <RightsWrapper
            type={false} server_id={data.server_id} arr={data.disallowed}
          />
        </div>
      </AnimatedDiv>
    )
  )
}

type RightsWrapperProps = {
  arr: any[]
  type: boolean
  server_id: number
}

const RightsWrapper = ({ arr, type, server_id }: RightsWrapperProps) => {

  const open = useUnit(openGiveServerAccessModal)

  return (
    <div>

      {arr.length > 0 ? <div>
        {arr.map(right => <RightCard server_id={server_id} key={right.right_id} right={right} />)}
      </div> : <p>Тут никого нет</p>}

      <Button
        onClick={() => open({ server_id: server_id, type: type })}
        className={s.button}
      >
        Добавить
      </Button>

    </div>
  )
}

type RightCardProps = {
  right: any
  server_id: number
}

const RightCard = ({ right, server_id }: RightCardProps) => {

  const { start: deleteRight } = useUnit(deleteServerRightQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить данное право? Группа или пользователь потеряет доступ к серверу.</p>,
    onAccept: right_id => deleteRight({ server_id: server_id, right_id: right_id })
  })

  return (
    <div className={s.card}>
      <div>
        <p className={s.name} style={{ color: right?.group?.color }}>{right?.group?.name ?? right?.user?.username}</p>
        {right.is_global && <p className={s.subtitle}>Глобальное право</p>}
      </div>
      {!right.is_global && <Close onClick={() => open(right.right_id)} />}
    </div>
  )
}