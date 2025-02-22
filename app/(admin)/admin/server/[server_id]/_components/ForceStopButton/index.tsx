import s from './ForceStopButton.module.css'
import { Shutdown } from '@/app/assets'
import React from 'react'
import { useConfirmModal } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { forceStopQuery } from '@/app/(admin)/admin/server/[server_id]/_components/Manage/model'
import { $server } from '@/app/(admin)/admin/server/[server_id]/model'

export const ForceStopButton = () => {

  const { status, id } = useUnit($server)
  const { start } = useUnit(forceStopQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите принудительно выключить сервер? Такое выключение может приводить к неправильной
      работе сервера, откатам и несохранению данных.</p>,
    onAccept: () => start(id)
  })

  return status?.canKill && (
    <div onClick={open} className={s.kill}>
      <Shutdown /> Убить
    </div>
  )
}