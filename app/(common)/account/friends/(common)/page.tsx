'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { listFriendsQuery } from '@/app/(common)/account/friends/(common)/model'
import { Avatar } from '@/app/_components/Avatar'
import { Button } from '@/app/_components/Button'
import Link from 'next/link'
import { Close } from '@/app/assets'
import { useConfirmModal, useLoad } from '@/app/lib/hooks'
import { clsx } from 'clsx'
import { addFriendQuery } from '@/app/(common)/account/friends/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function FriendsPage() {

  useLoad(listFriendsQuery)

  const { data } = useUnit(listFriendsQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите отклонить возможное предложение? <br /><br /> Вы больше не получите предложение о
      дружбе с этим игроком.</p>
  })

  return (
    data && <AnimatedDiv>
      {data.suggestions.length > 0 && (
        <>
          <h3>Возможно, вы знакомы:</h3>
          <div className={s.container}>
            {data.suggestions.map((suggest: any, i: number) => i < 7 ? (
              <div key={suggest.id} className={s.suggest}>
                <Avatar size={70} className={s.avatar} username={suggest.username} />
                <h3>{suggest.username}</h3>
                <div>
                  <Button
                    onClick={() => open(suggest.id)}
                    secondary
                    className={clsx(s.suggestButton, s.declineSuggestion)}
                  >
                    <Close />
                  </Button>
                  <Button
                    onClick={() => addFriendQuery.start(suggest.username)}
                    secondary
                    className={clsx(s.suggestButton, s.acceptSuggestion)}
                  >
                    <Close />
                  </Button>
                </div>
              </div>
            ) : null)}
          </div>
        </>
      )}

      {data.online.length > 0 && (
        <>
          <h3>Друзья онлайн</h3>
          <div className={s.container}>
            {data.online.map((request: any) => (
              <div key={request.username} className={s.user}>
                <Avatar size={65} className={s.avatar} username={request.username} />
                <div>
                  <h3>{request.username}</h3>
                  <p className={s.online}>Играет на {request.servers.map((server: any, ix: number) => (
                    <Link key={server.server} href={'/mod-packs/' + server.server}>
                      {server.server + (ix + 1 !== request.servers.length ? ', ' : '')}
                    </Link>
                  ))}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <h3 className={s.title}>Не в сети</h3>
      <div className={s.container}>
        {data.offline.map((user: any) => (
          <div key={user.username} className={s.user}>
            <Avatar size={65} className={s.avatar} username={user.username} />
            <div>
              <h3>{user.username}</h3>
              <p>{user.lastActive}</p>
            </div>
          </div>
        ))}
        {data?.offline?.length < 1 && <p className={s.missing}>Пока что никого нет</p>}
      </div>
    </AnimatedDiv>
  )
}