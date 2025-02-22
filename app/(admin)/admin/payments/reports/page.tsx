'use client'

import { Property } from '@/app/_components/Property'
import { SelectPeriod } from '../../_components/SelectPeriod'
import { useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { getReportPaymentQuery } from './model'

import s from './page.module.css'
import { Info } from '@/app/assets'
import { Tip } from '@/app/_components/Tip'
import { Preloader } from '@/app/_components/Preloader'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function ReportPage() {

  const { data, pending, start: get } = useUnit(getReportPaymentQuery)

  const [ month, setMonth ] = useState(new Date().getMonth() + 1)
  const [ year, setYear ] = useState(new Date().getFullYear())

  useEffect(() => {
    get({ month: month, year: year })
  }, [ month, year ])

  return (
    <AnimatedDiv>
      <h3>Платёжные отчёты по месяцам</h3>

      <SelectPeriod
        month={month} year={year} setYear={setYear} setMonth={setMonth} loading={pending}
      />

      {!pending && data ? <>
        <div className={s.wrapperBlocksStats}>
          <div className={s.blockStat}>
            <hr />
            <h2>{data.income.toLocaleString()}р</h2>
            <p>Прибыль</p>
          </div>
          <div className={s.blockStat}>
            <hr />
            <h2>{data.revenue.toLocaleString()}р</h2>
            <p>Выручка</p>
          </div>
          <div className={s.blockStat}>
            <hr />
            <h2>{data.expenses.toLocaleString()}р</h2>
            <p>Расходы</p>
          </div>
        </div>

        <h3>Другие данные</h3>

        <div className={s.moreStats}>
          <Property
            title="Количество проведённых платежей"
            value={data.count.toLocaleString()}
          />
          <Property
            title="Средняя прибыль за день"
            value={data.avgRevenue.toLocaleString() + 'р'}
          />
          <Property
            title={<>Рентабельность продаж <Tip
              content="Характеризует размер прибыли в расчёте на 1 рубль выручки" config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip></>}
            value={data.profitability.toLocaleString() + '%'}
          />
        </div>

        <div className={s.wrapperBlocksStats + ' ' + s.wrapperShifts}>
          <div className={s.blockStat}>
            <h2>{data.shifts.all.toLocaleString()}</h2>
            <p>Общие траты игроков, мон.</p>
            <p>{data.shifts.allSuperPercentage}% сравнение от выручки</p>
          </div>
          <div className={s.blockStat}>
            <h2>{data.shifts.groups.toLocaleString()}
              <span>*{data.shifts.groupsPercentage}%</span></h2>
            <p>Траты на привилегии, мон.</p>
            <h2>{data.shifts.groupsReal.toLocaleString()}р <span>*{data.shifts.groupsRealPercentage}%</span>
            </h2>
            <p>Возможные траты рублей на привилегии <Tip
              content="Часто, количество потраченных игроками монет сильно больше купленных монет. Во сколько раз количество потраченых монет больше выручки, во столько раз это число меньше в сравнении с реальной тратой монет на категорию."
              config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip></p>
            <p>{data.shifts.groupsAbsPercentage}% в сравнении</p>
          </div>

          <div className={s.blockStat}>
            <h2>{data.shifts.sets.toLocaleString()}
              <span>*{data.shifts.setsPercentage}%</span></h2>
            <p>Траты на наборы, мон.</p>
            <h2>{data.shifts.setsReal.toLocaleString()}р <span>*{data.shifts.setsRealPercentage}%</span>
            </h2>
            <p>Возможные траты рублей на наборы <Tip
              content="Часто, количество потраченных игроками монет сильно больше купленных монет. Во сколько раз количество потраченых монет больше выручки, во столько раз это число меньше в сравнении с реальной тратой монет на категорию."
              config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip></p>
            <p>{data.shifts.setsAbsPercentage}% в сравнении</p>
          </div>

          <div className={s.blockStat}>
            <h2>{data.shifts.items.toLocaleString()}
              <span>*{data.shifts.itemsPercentage}%</span></h2>
            <p>Траты на предметы, мон.</p>
            <h2>{data.shifts.itemsReal.toLocaleString()}р <span>*{data.shifts.itemsRealPercentage}%</span>
            </h2>
            <p>Возможные траты рублей на предметы <Tip
              content="Часто, количество потраченных игроками монет сильно больше купленных монет. Во сколько раз количество потраченых монет больше выручки, во столько раз это число меньше в сравнении с реальной тратой монет на категорию."
              config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip></p>
            <p>{data.shifts.itemsAbsPercentage}% в сравнении</p>
          </div>
        </div>

        <p>*процент числа от выручки</p>
      </> : <Preloader />}
    </AnimatedDiv>
  )
}