import s from './ServerStatusLap.module.css'
import { clsx } from 'clsx'

type Props = {
  status: number
  size?: number
  live?: boolean
}

export const ServerStatusLap = ({ status = 1, size = 16, live = true }: Props) => {
  return (
    <div
      style={{ width: size + 'px' }}
      className={clsx(
        s.status,
        live && s.live,
        status === 1 && s.started,
        status === 2 && s.stopped,
        status === 3 && s.restarting,
        status === 4 && s.staring,
        status === 5 && s.stopping
      )}
    />
  )
}