'use client'

import { animated } from 'react-spring'

import { Button } from '@/app/_components/Button'
import s from './content.module.css'

export const Content = ({ scroll }: { scroll: number }) => {

  return (
    <main className={s.container}>
      <div>
        <div
          className={s.wrapper}
          style={{ transform: 'translate3d(0px, ' + scroll / 4 + 'px, 0px)' }}
        >

          <h1 className={s.title}>Добро пожаловать на
          Eviland</h1>

          <div className={s.splashesWrapper}>

            
                <animated.div className={s.splash} style={{ height: '1', overflow: 'hidden' }}>
                Погрузитесь в удивительный мир Eviland - где магия и технология сливаются воедино и создают идеальную гармонию для комфортной игры
                </animated.div>
        

          </div>
          <div className={s.start}>
            <Button
              href="/launcher"
              className={s.launcherButton}
            >
              Начать ирать
            </Button>
            <Button
              href="/rules"
              className={s.rulesButton}
            >
              Правила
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