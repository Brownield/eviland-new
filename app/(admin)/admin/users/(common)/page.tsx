'use client'

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'

import { getStatisticsUsersQuery } from '@/app/(admin)/admin/users/(common)/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'
import { decl } from '@/app/lib/string/decl'
import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import s from './page.module.css'

export default function StatisticsPage() {

  useLoad(getStatisticsUsersQuery)

  const dl = (num: number) => decl('{} игрок', '{} игрока', '{} игроков', num)

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Tooltip,
    ArcElement,
    Legend
  )

  const { data } = useUnit(getStatisticsUsersQuery)

  return (
    data && <AnimatedDiv>
      <h3>Статистики аккаунтов</h3>

      <div className={s.wrapperStats}>
        <div>
          <p>Всего</p>
          <h3>{dl(data.stats.count)}</h3>
        </div>
        <div>
          <p>За сегодня</p>
          <h3>{dl(data.stats.perDay.this)}</h3>
          <p>{data.stats.perDay.last} за сутки</p>
        </div>
        <div>
          <p>За эту неделю</p>
          <h3>{dl(data.stats.perWeek.this)}</h3>
          <p>{data.stats.perWeek.last} за неделю</p>
        </div>
        <div>
          <p>За этот месяц</p>
          <h3>{dl(data.stats.perMonth.this)}</h3>
          <p>{data.stats.perMonth.last} за месяц</p>
        </div>
        <div>
          <p>За этот год</p>
          <h3>{dl(data.stats.perYear.this)}</h3>
          <p>{data.stats.perYear.last} за год</p>
        </div>
      </div>

      <div className={s.charts}>
        <div>
          <h3>Тенденция регистраций по дням</h3>
          <Line
            data={{
              labels: data.chart.month.labels,
              datasets: [
                {
                  label: 'В это же время',
                  data: data.chart.month.data.perPeriodic,
                  backgroundColor: '#99126b',
                  borderColor: '#99126b',
                  borderWidth: 2,
                  tension: 0.3
                },
                {
                  label: 'За весь день',
                  data: data.chart.month.data.perDay,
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
          <h3>Тенденция регистраций по месяцам</h3>
          <Line
            data={{
              labels: data.chart.year.labels,
              datasets: [
                {
                  label: 'В этот же день',
                  data: data.chart.year.data.perPeriodic,
                  backgroundColor: 'rgba(153, 102, 255)',
                  borderColor: 'rgba(153, 102, 255)',
                  borderWidth: 2,
                  tension: 0.3
                },
                {
                  label: 'За весь месяц',
                  data: data.chart.year.data.perDay,
                  backgroundColor: 'rgba(54, 162, 235)',
                  borderColor: 'rgba(54, 162, 235)',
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

      <div className={clsx(s.charts, s.secondary)}>

        <div>

          <h3>География регистраций</h3>

          <Doughnut
            data={{
              labels: data.chart.geographical.labels,
              datasets: [
                {
                  label: 'Страна регистрации',
                  data: data.chart.geographical.data,
                  backgroundColor: Object.values({
                    blue: 'rgb(54, 162, 235)',
                    orange: 'rgb(255, 159, 64)',
                    green: 'rgb(75, 192, 192)',
                    yellow: 'rgb(255, 205, 86)',
                    purple: 'rgb(153, 102, 255)',
                    red: 'rgb(255, 99, 132)',
                    grey: 'rgb(201, 203, 207)'
                  }),
                  borderWidth: 0
                }
              ]
            }}
            options={{
              plugins: {
                legend: {
                  display: false
                },
                tooltip: {
                  callbacks: {
                    footer: (tooltipItems) => {
                      let percent = tooltipItems[0].parsed / data.stats.count * 100

                      return 'В соотношении: ' + percent.toFixed(2) + '%'
                    }
                  }
                }
              }
            }}
          />

        </div>

        <div>

          <h3>Суммарное количество голосов от пользователей</h3>

          <Bar
            data={{
              labels: data.chart.voting.labels,
              datasets: [
                {
                  label: 'Общие голоса на мониторингах',
                  data: data.chart.voting.data.common,
                  backgroundColor: 'rgba(255, 206, 86)',
                  borderColor: 'rgba(255, 206, 86)',
                  borderWidth: 2
                }
              ]
            }}
            options={{
              plugins: {
                legend: {
                  display: false
                }
              },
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

    </AnimatedDiv>
  )
}