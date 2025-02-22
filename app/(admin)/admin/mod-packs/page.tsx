'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { $commonAdmin } from '../model'
import { DownArrow, Edit } from '@/app/assets'
import Link from 'next/link'
import { ServerStatusLap } from '@/app/(common)/mod-packs/components/ServerStatusLap'
import { API_URL } from '@/app/lib/config'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function ModPacksPage() {

  const { mod_packs } = useUnit($commonAdmin)

  const mainList = mod_packs.filter((mp: any) => mp.env_status <= 1)
  const devList = mod_packs.filter((mp: any) => mp.env_status > 1 && mp.env_status <= 3)
  const otherList = mod_packs.filter((mp: any) => mp.env_status > 3)

  return (
    <AnimatedDiv className={s.overlay}>

      {mainList.length > 0 && <>
        <h2>Список сборок и серверов проекта</h2>

        <p className={s.desc}>Выберите для редактирования нужную сборку или сервер, чтобы перейти в управление.</p>

        <ModPackList mod_packs={mainList} />
      </>}

      {devList.length > 0 && <>
        <h2>Разрабатываемые сборки</h2>
        <p className={s.desc}>Эти сборки находятся на стадии активной разработки, их нужно настраивать также, как и
          открытые.</p>

        <ModPackList mod_packs={devList} />
      </>}

      {otherList.length > 0 && <>
        <h2>Остальные сборки</h2>

        <p className={s.desc}>В этом разделе сборки, которые не разрабатываются, являются копиями уже существующих или
          являются шаблонными</p>

        <ModPackList mod_packs={otherList} />
      </>}
    </AnimatedDiv>
  )
}


const ModPackList = ({ mod_packs }: { mod_packs: any }) => {

  const { hosts } = useUnit($commonAdmin)

  return (
    <div className={s.container}>
      {mod_packs.map((mod_pack: any) => (
        <div key={mod_pack.id} className={s.card}>
          {mod_pack.image_hash ? <div
            style={{ backgroundImage: 'url(' + API_URL + 'picture.view?h=500&hash=' + mod_pack.image_hash + ')' }}
            className={s.image}
          /> : null}
          <div className={s.information}>
            <h3>{mod_pack.name}, {mod_pack.version} <Link
              href={'/admin/mod-packs/' + mod_pack.id}
              className={s.edit}
            ><Edit /> #{mod_pack.id}</Link></h3>

            <div className={s.servers}>
              {mod_pack.servers.map((server: any) => (
                <Link href={'/admin/server/' + server.id} key={server.id} className={s.server}>
                  <div className={s.serverInfo}>
                    <div className={s.serverNameBlock}>

                      <ServerStatusLap status={server.status} />

                      {server.status === 1 && <p className={clsx(s.status, s.players)}>{server.online.current}</p>}
                      {server.status === 2 && <p className={clsx(s.status, s.offed)}>Off</p>}
                      {server.status === 3 && <p className={clsx(s.status, s.restart)}>Res</p>}
                      {server.status === 4 && <p className={clsx(s.status, s.staring)}>Sta</p>}

                      <h3>{mod_pack.name} {server.postfix}</h3>
                    </div>
                    <p>{hosts.filter((h: any) => h.id === server.host_id)[0].name}, порт {server.port},
                      ID {server.id}</p>
                  </div>
                  <div className={s.icon}>
                    <DownArrow />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}