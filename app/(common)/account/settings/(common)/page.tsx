'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { settingsQuery } from '@/app/(common)/account/settings/(common)/model'
import { Personal } from './components/Personal'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'
import { accountQuery } from '../../model'

export default function MainPage() {

  useLoad(accountQuery)

  const { data } = useUnit(accountQuery)

  return (
    data && <AnimatedDiv>
      <h3 className={s.title}>Персональные данные</h3>
      <p className={s.desc}>Заполните информацию о себе, чтобы пользоваться приятными фишками проекта, например -
        получать поздравления с днём рождения</p>
      <Personal
        state={data}
      />
      <h3 className={s.title}>Электронная почта</h3>
      <p className={s.desc}>Вы можете управлять основной электронной почтой, а также добавлять и убирать
        дополнительные.</p>

      <p className={s.email}>Основная почта: <span>{data.session.email}</span></p>
    </AnimatedDiv>
  )
}