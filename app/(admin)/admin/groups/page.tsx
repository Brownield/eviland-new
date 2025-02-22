'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { getAdminStaffQuery } from '@/app/(admin)/admin/groups/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Fragment } from 'react'
import { Tip } from '@/app/_components/Tip'
import Link from 'next/link'
import { Avatar } from '@/app/_components/Avatar'
import { useLoad } from '@/app/lib/hooks'

export default function GroupsPage() {

  useLoad(getAdminStaffQuery)

  const { data } = useUnit(getAdminStaffQuery)

  return (
    data && <AnimatedDiv>
      <h3>Состав проекта</h3>

      <p className={s.desc}>Вы можете смотреть, кто входит в состав проекта. Чтобы редактировать роли пользователя,
        нажмите на его ник</p>

      <div className={s.container}>
        {data.list.map((staffRole: any) => staffRole.players.length > 0 && (
          <div key={staffRole.id}>
            <h3 className={s.roleTitle}><span style={{ background: staffRole.color + 'BB' }} />{staffRole.name}</h3>

            <div className={s.usersContainer}>
              {staffRole.players.map((player: any) => (
                <div key={player.id} className={s.user}>
                  <header>
                    <Avatar className={s.avatar} size={70} username={player.username} />
                  </header>
                  <main>
                    <Link
                      style={{ color: staffRole.color }}
                      href={'/admin/user/' + player.username}
                      title={player.username}
                      className={s.name}
                    >
                      {player.username}
                    </Link>
                    <p className={s.from}>Назначен {player.from}</p>
                    <p
                      className={s.from}
                    >Сборки: {typeof player.mod_packs === 'object' ? Object.keys(player.mod_packs)
                      .map((mod_pack_short, i) => (
                        <Fragment key={mod_pack_short}>
                          <Tip
                            content={player.mod_packs[mod_pack_short].map((server: any, is: number) => (
                              <Fragment key={server.postfix}>
                                <p>{server.mod_pack_name} {server.postfix}</p>
                                {is + 1 !== player.mod_packs[mod_pack_short].length && ', '}
                              </Fragment>
                            ))}
                          >
                            {ref => <Link
                              ref={ref}
                              className={s.server}
                              title={'Сборка ' + player.mod_packs[mod_pack_short][0]?.mod_pack_name + '. Нажмите, что бы перейти'}
                              href={'/mod-packs/' + player.mod_packs[mod_pack_short][0]?.mod_pack_name}
                            >{mod_pack_short}</Link>}
                          </Tip>
                          {i + 1 !== Object.keys(player.mod_packs)?.length && ', '}
                        </Fragment>
                      )) : 'все'}</p>
                  </main>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedDiv>
  )
}