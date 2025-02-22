'use client'

import s from './page.module.css'
import { useEffect, useState } from 'react'
import { SelectPeriod } from '@/app/(admin)/admin/_components/SelectPeriod'
import { Property } from '@/app/_components/Property'
import { useUnit } from 'effector-react'
import { getModPackDistributionQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/distribution/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function DistributionPage({ params }: { params: { mod_pack_id: number } }) {

  const { data, pending, start: get } = useUnit(getModPackDistributionQuery)

  const [ month, setMonth ] = useState(new Date().getMonth() + 1)
  const [ year, setYear ] = useState(new Date().getFullYear())

  useEffect(() => {
    get({ mod_pack_id: params.mod_pack_id, month: month, year: year })
  }, [ params, year, month ])

  return (
    data && <AnimatedDiv>

      <SelectPeriod month={month} year={year} setYear={setYear} setMonth={setMonth} loading={pending} />

      {!pending && <AnimatedDiv className={s.wrapper}>
        <h3>Статистика наборов</h3>
        <Property
          title="Куплено наборов за период"
          value={data.sets.count}
        />
        <Property
          title="Сумма в монетах"
          value={data.sets.sum.coins}
        />
        <Property
          title="Сумма в сианах"
          value={data.sets.sum.subCoins}
        />

        <div className={s.sets}>
          {data.sets.distribution.map((set: any) => (
            <div className={s.set} key={set.id}>
              <h3>{set.name}</h3>
              <p>Куплено: {set.count}</p>
            </div>
          ))}
        </div>

        <h3>Статистика привилегий</h3>
        <Property
          title="Потрачено монет на привилегии"
          value={data.groups.sum}
        />
      </AnimatedDiv>}
    </AnimatedDiv>
  )
}