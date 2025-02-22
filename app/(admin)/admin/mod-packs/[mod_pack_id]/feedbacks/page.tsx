'use client'

import { useUnit } from 'effector-react'
import {
  $feedbacks,
  getModPackFeedbacksQuery,
  resetFeedbacks
} from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/feedbacks/model'
import { useEffect } from 'react'

import s from './page.module.css'
import { Avatar } from '@/app/_components/Avatar'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Button } from '@/app/_components/Button'
import { Line } from 'react-chartjs-2'
import { CategoryScale, Chart, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js'

export default function FeedBackPage({ params }: { params: { mod_pack_id: number } }) {

  Chart.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip
  )

  const { start: get, pending, data } = useUnit(getModPackFeedbacksQuery)

  const feedbacks = useUnit($feedbacks)
  const reset = useUnit(resetFeedbacks)

  useEffect(() => {
    if (params.mod_pack_id) get({ mod_pack_id: params.mod_pack_id })

    return () => reset()
  }, [ get, params, reset ])

  const smileClassName = (smile: number) => clsx(
    smile === 1 && s.smile1,
    smile === 2 && s.smile2,
    smile === 3 && s.smile3
  )

  return data && <AnimatedDiv>

    <h3>График лояльности игроков по месяцам на {data.mod_pack_name}</h3>

    <p className={s.desc}>На графике представлено процентное соотношение типа отзывов игроков по месяцам. Чем больше
      зелёного и меньше других - тем лучше.</p>

    <div className={s.chart}>
      <Line
        data={{
          labels: data.chart.labels,
          datasets: [
            {
              label: 'Позитивный фидбек',
              data: data.chart.positive,
              backgroundColor: 'rgba(160, 217, 17)',
              borderColor: 'rgba(160, 217, 17)',
              borderWidth: 2,
              tension: 0.3
            },
            {
              label: 'Нейтральный фидбек',
              data: data.chart.neutral,
              backgroundColor: 'rgba(255, 159, 64)',
              borderColor: 'rgba(255, 159, 64)',
              borderWidth: 2,
              tension: 0.3
            },
            {
              label: 'Негативный фидбек',
              data: data.chart.negative,
              backgroundColor: 'rgba(250, 105, 119)',
              borderColor: 'rgba(250, 105, 119)',
              borderWidth: 2,
              tension: 0.3
            }
          ]
        }}
        options={{
          aspectRatio: (data.chart.labels.length ?? 1) / 2,
          scales: {
            y: {
              grace: '25%',
              beginAtZero: true
            }
          }
        }}
      />
    </div>

    <h3>Последние отзывы (Всего: {data.count})</h3>

    <p className={s.desc}>Вы можете посмотреть обратную связь от пользователей. Игроки ставят оценку после того как
      завершили игру.</p>

    <table className={s.table}>
      <thead>
      <tr>
        <th>Пользователь</th>
        <th>Время создания</th>
        <th>В частности</th>
        <th>Подробно</th>
      </tr>
      </thead>

      {feedbacks.map((feedback, i) => (
        <tr key={feedback.id}>
          <td className={smileClassName(feedback.smile)}>
            <div className={s.avatar}>
              <Avatar username={feedback.user.username} size={35} />
              <p>{feedback.user.username}</p>
            </div>
          </td>
          <td>{feedback.created_time}</td>
          <td>{feedback.particular}</td>
          <td>{feedback.details}</td>
        </tr>
      ))}
    </table>

    <Button
      disabled={data.offset + data.limit >= data.count}
      onClick={() => get({
        mod_pack_id: params.mod_pack_id,
        offset: data.offset + data.limit,
        limit: data.limit
      })}
      loading={pending}
    >
      Загрузить ещё
    </Button>
  </AnimatedDiv>
}