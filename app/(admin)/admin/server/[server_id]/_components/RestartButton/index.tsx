import { useUnit } from 'effector-react'
import { Button } from '@/app/_components/Button'
import s from './RestartButton.module.css'
import { Refresh } from '@/app/assets'
import { openRestartServerModal } from '@/app/(admin)/admin/server/[server_id]/_modals/Restart/model'

export const RestartButton = ({ server_id }: { server_id: number }) => {

  const open = useUnit(openRestartServerModal)

  return (
    <Button
      onClick={() => open(server_id)}
      className={s.restart}
    >
      <Refresh />
    </Button>
  )
}