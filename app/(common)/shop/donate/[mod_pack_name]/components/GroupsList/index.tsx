'use client'

import { animated, useTransition } from 'react-spring'
import { Button } from '@/app/_components/Button'

import s from './GroupsList.module.css'
import { DonateRight } from '@/app/_components/DonateRight'
import { useClient } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { openDonateModal } from '@/app/(common)/_modals/Donate/model'

export const GroupsList = ({ list, mod_pack_id }: { list: any[], mod_pack_id: number }) => {

  const open = useUnit(openDonateModal)

  const transition = useTransition(list, {
    trail: 500 / list.length,
    from: { opacity: 0, scale: 0.5 },
    enter: { opacity: 1, scale: 1 },
    leave: { opacity: 0, scale: 0.5 }
  })

  const isClient = useClient()

  let i = 0

  return isClient && transition((style: any, don) => (
    <animated.div
      style={style}
      key={don.id}
      className={s.animated}
    >
      <div
        className={s.item}
        onClick={() => open({ group_id: don.id, mod_pack_id: mod_pack_id })}
      >
        <header>
          <h2>{don.name}</h2>
        </header>
        <main>
          {don.rights.map((right: any) => (<DonateRight
            key={right.desc}
            title={right.desc}
            color={i + 1}
            about={right.about}
            image={right.image}
          />))}
        </main>
        <footer>
          <div className={s.desc}>
            <p>{don.dep && ('Включает возможности ' + don.dep)}</p>
          </div>
          {!(i++ || 0)}
          <Button className={s.button} secondary>Подробнее</Button>
        </footer>
      </div>
    </animated.div>
  ))
}