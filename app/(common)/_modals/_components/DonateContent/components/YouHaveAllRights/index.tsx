import s from './YouHaveAllRights.module.css'
import { Tick } from '@/app/assets'

export const YouHaveAllRights = () => {
  return (
    <div className={s.overlay}>
      <Tick />
      <p>У вас есть все возможности</p>
    </div>
  )
}