'use client'

import { animated, useTransition } from 'react-spring'
import { useEffect, useState } from 'react'
import { splashes as splashesList } from './splashes'

import s from './content.module.css'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'

export const Content = ({ scroll }: { scroll: number }) => {

  const [ splashes, setSplashes ] = useState('')
  const [ num, setNum ] = useState(0)

  useEffect(() => {
    setTimeout(() => setNum(num + 1), 10000)

    if (num > splashesList.length - 1) setNum(0)
    setSplashes(splashesList[num])
  }, [ num ])

  const transitions = useTransition(splashes, {
    from: {
      opacity: 0, height: 0, innerHeight: 0, transform: 'perspective(600px) rotateX(-180deg)'
    },
    enter: { opacity: 1, height: 35, innerHeight: 35, transform: 'perspective(600px) rotateX(0)' },
    leave: { opacity: 0, height: 0, innerHeight: 0, transform: 'perspective(600px) rotateX(180deg)' }
  })

  const { mod_packs } = useUnit($common)

  return (
    <main className={s.container}>
      <div>
        <div
          className={s.wrapper}
          style={{ transform: 'translate3d(0px, ' + scroll / 4 + 'px, 0px)' }}
        >

          <h1 className={s.title}>Привет, ты на проекте Eviland - <br />в нашем мире Minecraft</h1>

          <div className={s.splashesWrapper}>
            {transitions(
              ({ innerHeight, ...styles }, item) => item && (
                <animated.div className={s.splash} style={{ ...styles, height: innerHeight, overflow: 'hidden' }}>
                  {item}
                </animated.div>
              )
            )}
          </div>
          <div className={s.start}>
            <Button
              href="/launcher"
              className={s.launcherButton}
            >
              Наш лаунчер
            </Button>

            {/* <OnlinePoint /> */}

            {/* <p className={s.online}>
              {mod_packs.online.current < 1 ? 'Нет' : mod_packs.online.current}
              {decl(' игрок ', ' игрока ', ' игроков ', mod_packs.online.current)}
              в сети
            </p> */}
          </div>
        </div>
      </div>
    </main>
  )
}