'use client'

import { Circle } from '@/app/_components/Circle'
import { Tip } from '@/app/_components/Tip'
import Link from 'next/link'
import { ServerCardTooltip } from '../ServerCardTooltip'
import s from './ServerCard.module.css'

export const ServerCard = ({ st }: { st: any }) => {

  const getColor = (mp: any) => {
    if (mp.status === 2) return '#fc3549'
    if (mp.status === 3) return '#FF9F40'
    return mp.color
  }

  const getPlaceholder = (mp: any) => {
    if (mp.status === 2) return 'off'
    if (mp.status === 3) return 'rel'
    return mp.online.current
  }

  const getPercent = (mp: any) => {
    if (mp.status !== 1) return 0
    return mp.online.current / (mp.online.maximum ?? 1) * 100
  }

  return (
    <Tip content={<ServerCardTooltip st={st} />} tooltipClassName={s.tooltip} config={{ placement: 'left' }}>
      {ref => (
        <Link href={'/mod-packs/' + st.name} ref={ref} className={s.cardServer}>

          <Circle
            text={getPlaceholder(st)}
            color={getColor(st)}
            percent={getPercent(st)}
          />

          <div className={s.info}>
            <div className={s.name}>
              <h4>{st.name}</h4>
              <div className={s.tags}>
                {st.env_status === 2 ? (
                  <Tip
                    tooltipClassName={s.tooltipTag}
                    content="Beta тест - это состояние сборки, когда она ещё тестируется, у таких сборок мы не можем гарантировать стабильность правильной работы"
                    config={{ placement: 'top' }}
                  >
                    {ref => <div ref={ref} className={s.tag}>Beta</div>}
                  </Tip>
                ) : null}
              </div>
            </div>
            <p className={s.desc}>{st.type?.title} {st.version}</p>
          </div>
        </Link>
      )}
    </Tip>
  )
}