'use client'

import { useUnit } from 'effector-react'
import { $commonAdmin } from '../model'

import s from './page.module.css'
import { Property } from '@/app/_components/Property'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function GeneralPage() {

  const { welcome, user, admin } = useUnit($commonAdmin)

  return (
    <AnimatedDiv className={s.wrapper}>
      <div className={s.personalInfo}>
        <h3>{welcome}</h3>
        <Property
          title="Ваш ник:"
          value={user.username}
        />
        <Property
          title="Игровая роль:"
          value={user.role.display_name}
        />
        <Property
          title="Роль выдана:"
          value={admin.from}
        />
        <Property
          title="Электронная почта:"
          value={admin.email}
        />
        <Property
          title="Ваш IP сейчас:"
          value={admin.ip}
        />
      </div>
    </AnimatedDiv>
  )
}