import s from './SelectServer.module.css'
import { useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'

interface SelectServerProps {
  set_server_id?: any
  mod_pack_id?: number
}

export const SelectServer = ({ set_server_id, mod_pack_id }: SelectServerProps) => {

  const { mod_packs } = useUnit($common)

  const [ mod_pack ] = useState(mod_packs.list.find(mp => mp.id === mod_pack_id))

  useEffect(() => {
    if (mod_pack?.servers?.length < 2) {
      set_server_id?.(mod_pack?.servers[0]?.id)
    }
  }, [ mod_pack?.servers, set_server_id ])

  return (
    <div className={s.overlay}>
      <div className={s.information}>
        <h3>Выберите сервер</h3>
        <p>Для продолжения выберите сервер, для которого будет показан предмет. Будьте внимательнее: предметы не
          переносятся между серверами</p>
      </div>
      <div>
        {mod_pack?.servers?.map((server: any) => (
          <div className={s.card} onClick={() => set_server_id?.(server.id)} key={server.id}>
            <h3>{mod_pack?.name} {server.postfix}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}