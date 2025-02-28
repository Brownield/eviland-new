'use client'

import { $profile, profileQuery } from '@/app/(common)/profile/[username]/model'
import { useUnit } from 'effector-react'
import { useEffect, useState } from 'react'

import {
  acceptFriendQuery,
  addFriendQuery,
  rejectFriendQuery,
  removeFriendQuery
} from '@/app/(common)/account/friends/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Avatar } from '@/app/_components/Avatar'
import { Button } from '@/app/_components/Button'
import { Ellipsis } from '@/app/_components/Ellipsis'
import { Property } from '@/app/_components/Property'
import { Tip } from '@/app/_components/Tip'
import { Close, ExternalLink, Logo } from '@/app/assets'
import { API_URL } from '@/app/lib/config'
import { decl } from '@/app/lib/string/decl'
import { clsx } from 'clsx'
import Link from 'next/link'
import s from './page.module.css'

export default function ProfilePage({ params }: { params: { username: string } }) {

  const { start: get, pending } = useUnit(profileQuery)
  const data = useUnit($profile)

  useEffect(() => {
    if (params.username) get(params.username)
  }, [params])

  const [scroll, setScroll] = useState(0)

  useEffect(() => {
    window.addEventListener('scroll', () => setScroll(window.scrollY))
    return () => window.removeEventListener('scroll', () => setScroll(window.scrollY))
  }, [])

  const deleteFriend = () => removeFriendQuery.start(params.username)
  const addFriend = () => addFriendQuery.start(params.username)
  const rejectFriend = () => rejectFriendQuery.start(params.username)
  const acceptFriend = () => acceptFriendQuery.start(params.username)

  const { pending: pendingAdd } = useUnit(addFriendQuery)
  const { pending: pendingReject } = useUnit(rejectFriendQuery)

  return data && !pending && <AnimatedDiv className={s.overlay}>
    <header className={s.header}>
      <div
        className={s.headerContent}
        style={{
          background: 'linear-gradient(45deg, ' + data.color + '99,#23272A)',
          transform: 'translate3d(0px, ' + scroll / 2 + 'px, 0px)'
        }}
      >
        <video
          playsInline={true}
          autoPlay={true}
          muted={true}
          loop={true}
          poster={data.background}
        >
          {/*{profileState.data.background.source.map(src => (*/}
          {/*  <source*/}
          {/*    key={src.type}*/}
          {/*    src={src.src}*/}
          {/*    type={src.type} />*/}
          {/*))}*/}
        </video>
      </div>
    </header>
    <main className={s.main}>
      <div className={s.container}>
        <div className={s.topMain}>
          <div className={s.avatarContainer}>
            <div
              className={s.avatar} style={{
                backgroundImage: 'url(' + 'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + ')',
                transform: 'rotate(' + (scroll / 50) + 'deg)'
              }}
            />
            <div className={s.onlineStatus}>
              {data.onlineStatus.type === 'game' && <div className={s.game} />}
              {data.onlineStatus.type === 'online' && <div className={s.online} />}
              {data.onlineStatus.type === 'offline' && <div className={s.offline} />}
            </div>
          </div>

          <div className={s.topContainer}>
            <div>
              <div className={s.username}>
                <h1>{params.username}</h1>
                {data.role.staff && <Tip
                  className={s.tip} content="Игрок является частью дружной команды проекта Eviland!"
                  config={{ placement: 'top' }}
                >
                  {ref => <div ref={ref}><Logo className={s.projectLogo} /></div>}
                </Tip>}
              </div>
              {data.status && <p>{data.status}</p>}
            </div>
            <div className={s.actions}>
              {data.actions.canBeFriends && (
                <Button
                  loading={pendingAdd}
                  onClick={addFriend}
                  className={s.friendButton}
                >
                  Добавить в друзья
                </Button>
              )}

              {data.actions.isRequested && (
                <Button
                  loading={pendingReject}
                  onClick={rejectFriend}
                  className={s.friendButton}
                  errored
                  secondary
                >
                  Отменить запрос
                </Button>
              )}

              {data.actions.isShipped && (
                <div className={s.shipped}>
                  {pendingReject || pendingAdd ? <div className={s.loading} /> : null}
                  <Button
                    onClick={acceptFriend}
                    className={s.friendButton}
                  >
                    Принять заявку
                  </Button>

                  <Button
                    onClick={rejectFriend}
                    className={clsx(s.friendButton, s.closeButton)}
                    errored
                    secondary
                  >
                    <Close />
                  </Button>
                </div>
              )}

              {data.actions.isFriend && (
                <div>
                  <Ellipsis>
                    <div onClick={deleteFriend} className={s.action}>
                      <div className={s.rejectIco}><Close /></div>
                      Удалить из друзей
                    </div>
                  </Ellipsis>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={s.wrapper}>
          <div className={s.content}>

            {data.gallery && (
              <div className={s.block}>
                <h3>Фотографии с {params.username} <span className={s.count}>
                  {Number(data.gallery.count_selfie) < 1 ? 'Нет' : data.gallery.count_selfie} фото</span>
                </h3>
                {data.gallery.selfie.length > 0 && <div className={s.pictures}>
                  {data.gallery.selfie.map((pic: any) => (
                    <div key={pic.id} className={s.pic} style={{ backgroundImage: 'url(' + pic.url + '&h=240)' }} />
                  ))}
                </div>}
              </div>
            )}

            <div className={s.block}>
              <h3>Общая информация</h3>
              <Property
                title="Зарегистрировался"
                value={data.reg_date}
              />
              <Property
                title="День рождения"
                value={data.birth_date}
                condition={data.birth_date}
              />
              <Property
                title="Настоящее имя"
                value={data.name}
                condition={data.name}
              />
              <Property
                title="Страница VK"
                value={<a
                  className={s.link} rel="noreferrer noopener" target="_Blank" href={'https://vk.com/id' + data.vk?.id}
                >{data.vk?.nws} <ExternalLink /></a>}
                condition={data.vk}
              />
              <Property
                title="Тег Discord"
                value={data.discord}
                condition={data.discord}
              />
              <h3>Финансы</h3>
              <div className={s.finances}>
                {data.coins !== false && <div className={s.finance}>
                  <b>{data.coins?.toLocaleString()}</b>
                  <p>{decl('монета', 'монеты', 'монет', data.coins)}</p>
                </div>}
                <div className={s.finance}>
                  <b>{data.subCoins?.toLocaleString()}</b>
                  <p>{decl('сиана', 'сианы', 'сиан', data.subCoins)}</p>
                </div>
              </div>
            </div>

            {data.gallery && (
              <div className={s.block}>
                <h3>В процессе игры <span
                  className={s.count}
                >{Number(data.gallery.count_in_game) < 1 ? 'Нет' : data.gallery.count_in_game} фото</span></h3>

                {data.gallery.in_game.length > 0 && (
                  <div className={clsx(s.pictures, s.inGame)}>
                    {data.gallery.in_game.map((pic: any) => (
                      <div
                        key={pic.id}
                        className={s.pic}
                        style={{ backgroundImage: 'url(' + pic.url + '&h=240)' }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className={s.block}>
              <h3>Активность</h3>

              <div className={s.finances}>
                <div className={s.finance}>
                  <b>{data.activity.onlineTime.toLocaleString()}</b>
                  <p>{decl('час', 'часа', 'часов', data.activity.onlineTime)} в игре</p>
                </div>
                <div className={s.finance}>
                  <b>{data.activity?.primaryServer ? (data.activity?.primaryServer?.name + ' ' + data.activity?.primaryServer?.postfix) : 'Не определено'}</b>
                  <p>любимый сервер</p>
                </div>
              </div>
            </div>
          </div>
          <div className={s.rightBar}>
            {data.complaints > 0 && <div className={s.block}>
              <p className={s.complaints}>
                {decl('{} подтверждённая жалоба', '{} подтверждённые жалобы', '{} подтверждённых жалоб', data.complaints)}
              </p>
            </div>}
            <div className={s.block}>
              <h3>Друзья <span
                className={s.count}
              >{(Number(data.count_friends) > 0 ? data.count_friends : 'Нет') + decl(' друг', ' друга', ' друзей', data.count_friends)}</span>
              </h3>
              <div className={s.friendsContainer}>
                {data.friends ? data.friends.map((friend: any) => (
                  <Link
                    key={friend.id}
                    href={'/profile/' + friend.username}
                    className={s.friend}
                  >
                    <Avatar username={friend.username} size={45} className={s.avatarFriend} />
                    <div>
                      <h4>{friend.username}</h4>
                      <p className={s.status}>{friend.status}</p>
                    </div>
                  </Link>
                )) : null}

                {data.count_friends > 7 && data.friends ? (
                  <p className={s.andMore}>И
                    ещё {decl('{} друг', '{} друга', '{} друзей', data.count_friends - 7)}</p>
                ) : null}

                {data.count_friends < 1 && data.friends ? (
                  <div className={s.noFriends}>
                    <p>Добавьте <b>{params.username}</b> в друзья, чтобы ему не было так обидно :(</p>
                  </div>
                ) : null}

                {!data.friends ? (
                  <div className={s.noFriends}>
                    <p><b>{params.username}</b> скрыл свой список друзей. Подайте заявку в друзья, после принятия
                      которой
                      отображаемой информации станет больше.</p>
                  </div>
                ) : null}

              </div>
            </div>

            {data.jointFriends.length > 0 ? <div className={s.block}>
              <h3>Общие друзья <span
                className={s.count}
              >{decl('{} игрок', '{} игрока', '{} игроков', data.count_joint_friends)}</span>
              </h3>
              <div className={s.jointContainer}>
                {data.jointFriends.map((friend: any) => (
                  <div
                    key={friend.id}
                    className={s.joint}
                  >
                    <Avatar username={friend.username} size={45} className={s.avatarJointFriend} />
                  </div>
                ))}
              </div>

              {data.count_joint_friends > 12 && (
                <p className={s.andMore}>И
                  ещё {decl('{} игрок', '{} игрока', '{} игроков', data.count_joint_friends - 12)}</p>
              )}

            </div> : null}

            {data.activity.near.length > 0 && <div className={s.block}>
              <h3>Часто играют вместе</h3>
              <div className={s.friendsContainer}>
                {data.activity.near.map((neared: any) => (
                  <Link
                    key={neared.id}
                    href={'/profile/' + neared.username}
                    className={s.friend}
                  >
                    <Avatar username={neared.username} size={45} className={s.avatarFriend} />
                    <div>
                      <h4>{neared.username}</h4>
                      <p
                        className={s.status}
                      >{decl('{} час', '{} часа', '{} часов', Math.round(neared.time / 3600))} вместе</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>}
          </div>
        </div>
      </div>
    </main>
  </AnimatedDiv>
}