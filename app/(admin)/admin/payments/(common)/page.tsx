'use client'

import { useUnit } from 'effector-react'
import { getPaymentsQuery } from './model'
import Link from 'next/link'
import { clsx } from 'clsx'

import s from './page.module.css'
import { Avatar } from '@/app/_components/Avatar'

import { Line } from 'react-chartjs-2'
import { CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function PaymentPage() {

  useLoad(getPaymentsQuery)

  const { data } = useUnit(getPaymentsQuery)

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip
  )

  ChartJS.unregister(Legend)

  return (
    data && <AnimatedDiv>
      <h3>Статистика платежей</h3>
      <div className={s.wrapper}>
        <CardStat
          state={data.stats.day}
          titles={[
            'За сегодня',
            'за эти сутки',
            'на это же время'
          ]}
        />
        <CardStat
          state={data.stats.week}
          titles={[
            'На этой неделе',
            'за последнюю неделю',
            'на это же время'
          ]}
        />
        <CardStat
          state={data.stats.month}
          titles={[
            'За этот месяц',
            'последний месяц',
            'на это же время'
          ]}
        />
        <CardStat
          state={data.stats.year}
          titles={[
            'В этом году',
            'за последний год',
            'на это же время'
          ]}
        />
        <CardStat
          state={data.stats.forever}
          forever={true}
          titles={[
            'За всё время'
          ]}
        />
      </div>
      <div className={s.charts}>
        <div>
          <h3>Заработок за последний месяц</h3>
          <Line
            data={{
              labels: data.charts.month.labels,
              datasets: [
                {
                  label: 'Заработок в день',
                  data: data.charts.month.data.perDay,
                  backgroundColor: 'rgba(255, 159, 64)',
                  borderColor: 'rgba(255, 159, 64)',
                  borderWidth: 2,
                  tension: 0.3
                }
              ]
            }}
            options={{
              scales: {
                y: {
                  grace: '10%',
                  beginAtZero: true
                }
              }
            }}
          />
        </div>
        <div>
          <h3>Средний заработок в день по неделям</h3>
          <Line
            data={{
              labels: data.charts.week.labels,
              datasets: [
                {
                  label: 'Средний заработок в день',
                  data: data.charts.week.data.avgWeek,
                  backgroundColor: 'rgba(54, 162, 235)',
                  borderColor: 'rgba(54, 162, 235)',
                  borderWidth: 2,
                  tension: 0.3
                },
                {
                  label: 'Общий недельный доход',
                  data: data.charts.week.data.sumWeek,
                  backgroundColor: 'rgba(153, 102, 255)',
                  borderColor: 'rgba(153, 102, 255)',
                  borderWidth: 2,
                  tension: 0.3
                }
              ]
            }}
            options={{
              scales: {
                y: {
                  grace: '10%',
                  beginAtZero: true
                }
              }
            }}
          />
        </div>
      </div>
      <h3 style={{ marginTop: '15px' }}>Топ спонсоров за этот месяц</h3>
      <div className={s.bestPlayers}>
        {data.best.map((user: any) => (
          <div className={s.bestPlayer} key={user.username}>
            <Avatar
              className={s.bestAvatar}
              username={user.username}
              size={60}
            />
            <Link
              href={'/admin/user/' + user.username + '/payments'} title={user.username} className={s.bestUsername}
            >{user.username}</Link>
            <p className={s.profit}>{user.profit}р</p>
          </div>
        ))}
      </div>
    </AnimatedDiv>
  )
}

interface CardStat {
  state?: any,
  titles?: any,
  forever?: boolean,
}

const CardStat = ({ state, titles, forever = false }: CardStat) => {

  const Colored = ({ sum }: { sum: number }) => {
    return <span className={sum > 0 ? s.positive : sum < 0 ? s.negative : s.zero}>{sum}р</span>
  }

  return (
    <div className={s.card}>
      <h2>{state.that}р {!forever ? <span
        className={clsx(s.comparison, state.comparison.positive ? s.positive : s.negative)}
      >
        {state.comparison.positive ? '+' : ''}
        {state.comparison.percentage}%
      </span> : null}</h2>
      <p>{titles[0]}</p>
      {!forever ? <p><Colored sum={state.last} /> за {titles[1]}</p> : null}
      {!forever ? <p><Colored sum={state.period} /> / <Colored sum={state.past} /> {titles[2]}</p> : null}
    </div>
  )
}