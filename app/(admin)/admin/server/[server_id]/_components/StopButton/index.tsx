import { useUnit } from 'effector-react'
import { Button } from '@/app/_components/Button'
import s from './StopButton.module.css'
import { Shutdown } from '@/app/assets'
import React from 'react'
import { openStopServerModal } from '@/app/(admin)/admin/server/[server_id]/_modals/Stop/model'

export const StopButton = ({ server_id }: { server_id: number }) => {

  const open = useUnit(openStopServerModal)

  return (
    <Button
      onClick={() => open(server_id)}
      className={s.stop}
    >
      <Shutdown />
    </Button>
  )
}