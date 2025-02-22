'use client'

import { FormEvent, useEffect, useState } from 'react'

import s from './SearchBlock.module.css'
import { Close, Search } from '@/app/assets'
import Link from 'next/link'
import { decl } from '@/app/lib/string/decl'
import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import { searchUsersQuery } from '@/app/(common)/account/components/SearchBlock/model'
import { useDebounce, useQueryError } from '@/app/lib/hooks'
import { Input } from '@/app/_components/Input'
import { Avatar } from '@/app/_components/Avatar'

export const SearchBlock = () => {

  const { pending, data, start: get } = useUnit(searchUsersQuery)
  const { isError, message } = useQueryError(searchUsersQuery)

  const [ usernameValue, setUsername ] = useState('')

  const clearField = () => {
    searchUsersQuery.reset()
    setUsername('')
  }
  const [ username ] = useDebounce<any>(usernameValue, 1500)

  useEffect(() => {
    if (username) get(username)
  }, [ username ])

  useEffect(() => {
    searchUsersQuery.reset()
  }, [])

  const onSubmit = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault()

    get(usernameValue)
  }

  return (
    <form onSubmit={onSubmit} className={s.wrapper}>
      <Input
        focusOnMount={username as boolean}
        type="text"
        disabled={pending}
        disablePadding
        value={usernameValue}
        onChange={(e: any) => setUsername(e.target.value)}
        placeholder="Поиск игроков"
        subContent={usernameValue ? <div onClick={clearField} className={s.icon}><Close /></div> :
          <div className={clsx(s.icon, s.search)}>
            <Search />
          </div>
        }
      />
      <button type="submit" style={{ display: 'none' }} />
      <div>
        {data ? <>
          {data.list.map((username: string) => (
            <div
              className={s.user}
              key={username}
            >
              <Avatar
                className={s.avatarClass}
                size={25}
                username={username}
              />
              <Link href={'/profile/' + username} className={s.desc}>
                <h4>{username}</h4>
              </Link>
            </div>
          ))}
          {data.count > 3 && <p className={s.more}>И
            ещё {decl('{} игрок', '{} игрока', '{} игроков', (data.count - 3))}</p>}
        </> : null}

        {isError && <p className={s.error}>{message}</p>}
      </div>
    </form>
  )
}