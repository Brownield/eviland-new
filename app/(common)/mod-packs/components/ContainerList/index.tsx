'use client'

import s from './ContainerList.module.css'
import { PageWrapper } from '@/app/_components/PageWrapper'
import { ModPackCard } from '@/app/(common)/mod-packs/components/ModPackCard'
import { ModPacksList } from '@/app/_components/ModPacksList'

export const ContainerList = () => {
  return (
    <PageWrapper className={s.containerWrapper}>
      <div className={s.container}>
        <ModPacksList className={s.list}>
          {mp => <ModPackCard key={mp.id} mod_pack={mp} />}
        </ModPacksList>
      </div>
    </PageWrapper>
  )
}