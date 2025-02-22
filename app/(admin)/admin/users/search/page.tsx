'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { searchAdminUsersQuery } from '@/app/(admin)/admin/users/search/model'
import { useEffect, useState } from 'react'
import { useDebounce } from '@/app/lib/hooks'
import Link from 'next/link'
import { Input } from '@/app/_components/Input'
import { Preloader } from '@/app/_components/Preloader'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function SearchPage() {
  const [ pValue, setValue ] = useState('')

  const [ value ] = useDebounce<any>(pValue, 700)

  const { start: search, pending, data } = useUnit(searchAdminUsersQuery)

  useEffect(() => {
    if (value) search(value)
  }, [ value ])

  return (
    <AnimatedDiv>
      <h3>Поиск пользователей</h3>

      <div className={s.search}>
        <Input
          disablePadding
          placeholder="Ник, Email, ID или UUID"
          value={pValue}
          onChange={e => setValue(e.target.value)}
          focusOnMount={true}
        />
      </div>

      {!pending ? data && <AnimatedDiv className={s.container}>

        {data?.list?.map((user: any) => (
          <Link href={'/admin/user/' + user.username} key={user.id} className={s.item}>
            <h4>Пользователь {user.username}</h4>
            <p>ID аккаунта: #{user.id}</p>
            <p>Email: {user.email}</p>
            <p>Монеты: {user.coins}</p>
            <p>Баланс серверов: {user.subCoins}</p>
            <p>Дата регистрации: {user.regDate}</p>
          </Link>
        ))}

      </AnimatedDiv> : <Preloader />}

    </AnimatedDiv>
  )
}