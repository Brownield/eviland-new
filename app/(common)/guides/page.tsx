'use client'

import { PageWrapper } from '@/app/_components/PageWrapper'

import s from './page.module.css'
import { Button } from '@/app/_components/Button'
import { useConfirmModal, useDebounce } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { createArticleQuery } from '@/app/(common)/articles/[address]/model'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { listArticlesQuery } from '@/app/(common)/guides/model'
import { Select } from '@/app/_components/Select'
import { Pagination } from '@/app/_components/Pagination'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Avatar } from '@/app/_components/Avatar'
import { decl } from '@/app/lib/string/decl'
import { Input } from '@/app/_components/Input'
import { Close, Search } from '@/app/assets'
import { clsx } from 'clsx'

export default function GuidesPage() {

  const { start: create, data: createData } = useUnit(createArticleQuery)

  const router = useRouter()

  useEffect(() => {
    if (createData?.address) {
      createArticleQuery.reset()
      router.push('/articles/' + createData?.address + '?editing=true')
    }
  }, [ createData?.address ])

  const open = useConfirmModal({
    content: <p>Вы собираетесь написать новый гайд. Обратите внимание, что создавая статью вы автоматически соглашаетесь
      с правилами размещения контента.</p>,
    acceptName: 'Продолжить',
    onAccept: create
  })

  const { start: get, data } = useUnit(listArticlesQuery)

  const [ sort, setSort ] = useState(1)
  const [ page, setPage ] = useState(1)
  const [ search, setSearch ] = useState('')

  const [ dSearch ] = useDebounce<string>(search, 700)

  useEffect(() => {
    get({
      sort: sort,
      page: page,
      search_string: dSearch
    })
  }, [ get, sort, page, dSearch ])

  return (
    data && <PageWrapper className={s.layout}>
      <aside className={s.aside}>
        <Button
          onClick={open}
          className={s.create}
        >
          Написать гайд
        </Button>
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск по гайдам"
          subContent={search ? <div onClick={() => setSearch('')} className={s.icon}><Close /></div> :
            <div className={clsx(s.icon, s.search)}>
              <Search />
            </div>
          }
        />
        <Select
          tooltip="Вариант сортировки"
          options={[
            { name: 'По релевантности', value: 1 },
            { name: 'Сначала новые', value: 2 },
            { name: 'Сначала старые', value: 3 },
            { name: 'Сначала популярные', value: 4 },
            { name: 'Сначала непопулярные', value: 5 }
          ]}
          onChange={setSort}
          value={sort}
        />
      </aside>
      <main className={s.list}>
        <h3>Список гайдов</h3>

        <AnimatedDiv className={s.container}>
          {data.list.map((article: any) => (
            <div
              className={s.card}
              onClick={() => router.push('/articles/' + article.address)}
              key={article.id}
            >
              <h3>{article.title}</h3>
              <div className={s.info}>
                <Avatar username={article.creator.username} size={20} />
                <p>{article.creator.username}</p>
                <hr />
                <p>{article.created_time}</p>
                <hr />
                <p>{decl('{} просмотр', '{} просмотра', '{} просмотров', article.views)}</p>
              </div>
              <div className={s.tags}>
                {article.tags.map((tag: string) => <p key={tag}>{tag}</p>)}
              </div>
            </div>
          ))}
        </AnimatedDiv>

        <Pagination
          countPages={data.pages_count}
          page={page}
          action={setPage}
        />
      </main>
    </PageWrapper>
  )
}