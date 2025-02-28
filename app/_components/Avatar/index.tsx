'use client'

import s from './Avatar.module.css'
import { API_URL } from '../../lib/config'
import { Tip } from '../Tip'
import Link from 'next/link'
import { decl } from '../../lib/string/decl'
import { Close, Complaint, Edit, Friends, Info, Key, Refresh, Tick, Trash } from '../../assets'
import { clsx } from 'clsx'
import { $user, miniProfileQuery } from '@/app/_components/Avatar/model'
import { useUnit } from 'effector-react'
import { OnlineCircle } from '@/app/_components/OnlineCircle'
import {
  acceptFriendQuery,
  addFriendQuery,
  rejectFriendQuery,
  removeFriendQuery
} from '@/app/(common)/account/friends/model'
import { Ellipsis } from '@/app/_components/Ellipsis'
import { $common } from '@/app/model'
import { useState } from 'react'
import { openComplaintModal } from '@/app/(common)/_modals/Complaint/model'

interface AvatarProps {
  size?: number,
  title?: string,
  username: string,
  className?: string,
  isNickname?: boolean,
}

export const Avatar = ({
  size,
  title,
  username,
  className,
  isNickname
}: AvatarProps) => {

  const { pending } = useUnit(miniProfileQuery)
  const user = useUnit($user)

  const get = () => miniProfileQuery.start(username)

  const [ active, setActive ] = useState(false)

  let timeout: NodeJS.Timeout

  const closeTooltip = () => {
    timeout = setTimeout(() => {
      setActive(false)
    }, 100)
  }

  const openTooltip = () => {
    clearTimeout(timeout)
    setActive(true)
    if (!active) get()
  }

  return (
    <div className={clsx(s.container, isNickname && s.onlyUserName)}>
      {active && user && !pending && <div
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltip}
        className={s.tooltip}
      >
        <div className={s.content}>
          <div className={s.header}>
            <div
              className={s.back}
              style={{
                backgroundImage: user.background ? ('url(' + API_URL + 'picture.view?hash=' + user.background + ')') : 'none',
                backgroundColor: user.backgroundColor + '99'
              }}
            />
            <Link
              className={s.avatar} style={{ backgroundImage: 'url(' + 'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + ')' }}
              href={'/profile/' + username}
            >
              <div className={s.blackout}><p>Профиль</p></div>
              <OnlineCircle onlineStatus={user.onlineStatus} />
            </Link>
            <div className={s.line}>
              <Actions
                user={user}
                get={get}
              />
            </div>
          </div>
          <h2>{username}</h2>

          <p className={s.status}>{user.status}</p>

          <div className={s.test}>
            {user.coins !== false && <div>
              <h3>{user.coins.toLocaleString()}</h3>
              <p className={s.text}>{decl('монета', 'монеты', 'монет', user.coins)}</p>
            </div>}
            <div>
              <h3>{user.online.toLocaleString()}</h3>
              <div className={clsx(s.inGame, s.text)}>{decl('час', 'часа', 'часов', user.online)}
                <Tip content="Количество часов, проведённых в игре" config={{ placement: 'bottom' }}>
                  {ref => <div ref={ref} className={s.info}><Info /></div>}
                </Tip>
              </div>
            </div>
            <div>
              <h3>{user.subCoins.toLocaleString()}</h3>
              <p className={s.text}>{decl('сиан', 'сиана', 'сиан', user.subCoins)}</p>
            </div>
          </div>

          <div className={s.roles}>
            {user.roles.map((role: any) => (<p
              key={role.id}
              style={{ backgroundColor: role.color + '20', color: role.color }}
              className={s.role}
            >
              {role.displayName + (role.server ? (' ' + role.server) : '')}
            </p>))}
          </div>
        </div>
      </div>}

      <Link
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltip}
        href={'/profile/' + username}
        className={clsx(className, isNickname ? s.nickname : s.icon)}
        style={{
          backgroundImage: 'url(' + 'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + '&type=2' + ')',
          width: size + 'px',
          height: size + 'px'
        }}
      >
        {isNickname && (title ?? username)}
      </Link>
    </div>
  )
}

interface ActionsProps {
  user: any
  get: () => void
}

const Actions = ({ user, get }: ActionsProps) => {

  const { session } = useUnit($common)
  const { actions, username } = user

  const deleteFriend = () => removeFriendQuery.start(username)
  const addFriend = () => addFriendQuery.start(username)
  const rejectFriend = () => rejectFriendQuery.start(username)
  const acceptFriend = () => acceptFriendQuery.start(username)

  const complaint = useUnit(openComplaintModal)

  return (
    <Ellipsis className={s.ellipsis}>
      {actions.isShipped && <div onClick={acceptFriend} className={s.action}>
        <div className={clsx(s.svgIco, s.accept)}><Tick /></div>
        Принять предложение
      </div>}

      {actions.isShipped && <div onClick={rejectFriend} className={s.action}>
        <div className={clsx(s.svgIco, s.reject)}><Close /></div>
        Отклонить предложение
      </div>}

      {actions.isShipped && <hr className={s.actionLiner} />}

      {actions.isRequested && <div onClick={rejectFriend} className={s.action}>
        <div className={clsx(s.svgIco, s.reject)}><Close /></div>
        Отменить запрос
      </div>}

      {actions.isMine && <Link href="/account" className={s.action}>
        <div className={s.svgIco}><Key /></div>
        Мой аккаунт
      </Link>}

      {actions.canBeFriends && <div onClick={addFriend} className={s.action}>
        <div className={clsx(s.svgIco, s.plus)}><Close /></div>
        Добавить в друзья
      </div>}

      {!actions.isMine && <div className={s.action}>
        <div className={s.svgIco}><Friends /></div>
        Пригласить в игру
      </div>}

      {!actions.isMine && <div onClick={() => complaint(username)} className={s.action}>
        <div className={s.svgIco}><Complaint /></div>
        Пожаловаться
      </div>}

      <hr className={s.actionLiner} />
      <div onClick={get} className={s.action}>
        <div className={s.svgIco}><Refresh /></div>
        Обновить
      </div>
      {session.access.can_open_panel && <Link href={'/admin/user/' + username} className={s.action}>
        <div className={s.svgIco}><Edit /></div>
        Управление игроком
      </Link>}
      {user.isFriend && <div onClick={deleteFriend} className={s.action}>
        <div className={clsx(s.svgIco, s.trash)}><Trash /></div>
        Удалить из друзей
      </div>}
    </Ellipsis>
  )
}