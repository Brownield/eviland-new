'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { votingPageQuery } from '@/app/(common)/account/voting/(common)/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function VotingPage() {

  useLoad(votingPageQuery)

  const { data } = useUnit(votingPageQuery)

  return (
    data && <AnimatedDiv>
      <h3>Общая информация</h3>

      <p className={s.desc}>Голосуя за наш проект на мониторингах вы будете получать голоса. Их
        можно обменять на скидки при пополнении баланса, в будущем будет доступен обмен на сианы (на выбранный
        сервер).</p>

      <div className={s.container}>
        <div className={s.progress}>
          <h4>{data.voices.balance}</h4>
          <p>Ваш баланс</p>
        </div>
        <div className={s.progress}>
          <h4>{data.voices.month} / {data.voices.maxMonth}</h4>
          <p>В этом месяце</p>
        </div>
        <div className={s.progress}>
          <h4>{data.voices.all}</h4>
          <p>За всё время</p>
        </div>
      </div>

      <h3>Мониторинги</h3>

      <p className={s.desc}>Переходите по ссылкам ниже и голосуйте за наш проект,
        вы также можете поделиться ссылками с друзьями и голосовать вместе.</p>

      <div className={s.monitorings}>
        {data.monitorings.map((monitoring: any) => (
          <a href={monitoring.url} target="_Blank" rel="noreferrer noopener" className={s.card} key={monitoring.id}>
            {monitoring.photo ? <img alt={monitoring.name} src={monitoring.photo} /> : null}
            <p>{monitoring.name}</p>
          </a>
        ))}
      </div>

    </AnimatedDiv>
  )
}