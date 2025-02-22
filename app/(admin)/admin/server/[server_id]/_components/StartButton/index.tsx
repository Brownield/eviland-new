import { useUnit } from 'effector-react'
import { startQuery } from '@/app/(admin)/admin/server/[server_id]/_components/Manage/model'
import { useConfirmModal } from '@/app/lib/hooks'
import s from './StartButton.module.css'
import { Shutdown } from '@/app/assets'
import React from 'react'
import { Button } from '@/app/_components/Button'

export const StartButton = ({ server_id }: { server_id: number }) => {

  const { start } = useUnit(startQuery)

  const open = useConfirmModal({
    content: <p>Подтвердите, что вы собираетесь включить сервер.</p>,
    onAccept: () => start(server_id)
  })

  return (
    <Button
      onClick={open}
      className={s.start}
    >
      <Shutdown />
    </Button>
  )
}