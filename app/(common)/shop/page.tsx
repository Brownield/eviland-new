'use client'

import { PageWrapper } from '@/app/_components/PageWrapper'
import { ModPacksList } from '@/app/_components/ModPacksList'
import Link from 'next/link'
import { Blocks, Crown, DownArrow } from '@/app/assets'

import s from './page.module.css'

export default function ShopPage() {
  return (
    <PageWrapper className={s.wrapper}>
      <h3>Выберите сервер</h3>
      <div className={s.container}>
        <ModPacksList>
          {mod_pack => (
            <div className={s.itemWrapper} key={mod_pack.name}>
              <div className={s.item}>
                <h3>{mod_pack.name} {mod_pack.version}</h3>
                <p className={s.desc}>{mod_pack.description}</p>

                <div className={s.wrapperButtons}>
                  <Link className={s.card} href={'/shop/donate/' + mod_pack.name}>
                    <Crown />
                    <p>Привилегии</p>
                    <DownArrow style={{ fill: mod_pack.color }} />
                  </Link>
                  <Link className={s.card} href={'/shop/' + mod_pack.name}>
                    <Blocks />
                    <p>Блоки и предметы</p>
                    <DownArrow style={{ fill: mod_pack.color }} />
                  </Link>
                </div>

              </div>
              <hr style={{ backgroundColor: mod_pack.color }} className={s.hr} />
              <p style={{ color: mod_pack.color }} className={s.backTitle}>{mod_pack.name}</p>
            </div>
          )}
        </ModPacksList>
      </div>
    </PageWrapper>
  )
}