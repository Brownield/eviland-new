import React from 'react'
import { ParallaxTop } from '@/app/_components/ParallaxTop'
import { modPackFx } from '@/app/lib/requests/common'
import { API_URL } from '@/app/lib/config'
import { PageWrapper } from '@/app/_components/PageWrapper'
import Link from 'next/link'
import { DownArrow } from '@/app/assets'

import s from './layout.module.css'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default async function CommonLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: {
    name: string
  }
}>) {

  const { slog, name, image_hash } = await modPackFx(params.name)

  return (
    <>
      <ParallaxTop
        height="440px" image={API_URL + 'picture.view?h=600&is_webp=true&webp_quality=50&hash=' + image_hash}
      >
        <h1>{slog}</h1>
        <h3>{name}</h3>
      </ParallaxTop>

      <PageWrapper width={900}>
        <Link href="/mod-packs" className={s.back}><DownArrow /> К списку серверов</Link>

        <ContextMenu
          className={s.nav}
          points={[
            { path: '/mod-packs/' + name, name: 'Основное', end: true },
            { path: '/mod-packs/' + name + '/online', name: 'Онлайн' },
            { path: '/mod-packs/' + name + '/assembling', name: 'Сборка' }
            // { path: '/mod-packs/' + name + '/gallery', name: 'Галерея' },
            // { path: '/mod-packs/' + name + '/reviews', name: 'Отзывы' },
          ]}
        />

        {children}
      </PageWrapper>
    </>
  )
}