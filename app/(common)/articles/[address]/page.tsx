'use client'

import s from './page.module.css'
import { useEffect, useState } from 'react'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useUnit } from 'effector-react'
import { articleQuery } from '@/app/(common)/articles/[address]/model'
import { Avatar } from '@/app/_components/Avatar'
import dynamic from 'next/dynamic'
import { Title } from '@/app/(common)/articles/[address]/_components/Title'
import { useSearchParams } from 'next/navigation'
import { decl } from '@/app/lib/string/decl'

const Content = dynamic(() => import('./_components/Content').then(c => c.Content), {
  ssr: false
})

export default function ArticlePage({ params }: { params: { address: string } }) {

  const searchParams = useSearchParams()

  const [ editMode, setEditMode ] = useState<boolean>(Boolean(searchParams.get('editing')))

  const { start: get, data } = useUnit(articleQuery)

  useEffect(() => {
    if (params.address) get(params.address)
    return () => articleQuery.reset()
  }, [ params, get ])

  return data && <AnimatedDiv className={s.layout}>
    <div className={s.content}>

      <Title editMode={editMode} />

      <div className={s.creating}>
        <Avatar
          className={s.avatar}
          username={data.creator.username}
          size={35}
        />
        <h3>{data.creator.username}</h3>
        <hr />
        <p>{data.type.title}</p>
        <hr />
        <p>{decl('{} просмотр', '{} просмотра', '{} просмотров', data.views)}</p>
      </div>

      <Content editMode={editMode} state={data} setEditMode={setEditMode} />
    </div>
  </AnimatedDiv>
}