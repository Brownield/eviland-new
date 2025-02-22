'use client'

import { useUnit } from 'effector-react'
import {
  $server,
  consoleAbortController,
  getServerQuery,
  serverConsolePullQuery
} from '@/app/(admin)/admin/server/[server_id]/model'
import { useEffect } from 'react'
import { useQueryError } from '@/app/lib/hooks'
import { Avatar } from '@/app/_components/Avatar'

import s from './page.module.css'
import { Console } from '@/app/(admin)/admin/server/[server_id]/_components/Console'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Manage } from './_components/Manage'
import { ConsoleContainer } from '@/app/(admin)/admin/server/[server_id]/_components/ConsoleContainer'

export default function ServerCommonPage({ params }: { params: { server_id: number } }) {

  const data = useUnit($server)

  const { start: get } = useUnit(getServerQuery)
  const { start: pull, data: dataPull } = useUnit(serverConsolePullQuery)
  const { isError, message } = useQueryError(getServerQuery)

  useEffect(() => {
    get(params.server_id)
    return () => {
      getServerQuery.reset()
      consoleAbortController.abort()
    }
  }, [ get, params ])

  useEffect(() => {
    pull(params.server_id)
  }, [ pull, params, dataPull ])

  if (isError) return <p>{message}</p>

  return data && (
    <AnimatedDiv className={s.wrapper}>

      <ConsoleContainer
        mod_pack_name={data.mod_pack?.name}
        postfix={data.postfix}
      />

      <div className={s.players}>
        <h3 className={s.title}>Игроки онлайн</h3>

        <div className={s.container}>
          {data.players?.length < 1 && (
            <p>Нет игроков в сети</p>
          )}
          {data.players?.map((player: any) => (
            <div className={s.player} key={player.id}>
              <Avatar className={s.avatar} size={35} username={player.username} />
              <div className={s.playerInfo}>
                <h3>{player.username}</h3>
                <p>{player.session}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedDiv>
  )
}