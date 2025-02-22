import { clsx } from 'clsx'
import { Tip } from '@/app/_components/Tip'
import { Info } from '@/app/assets'
import { CSSProperties, MouseEventHandler } from 'react'

import s from './ModCard.module.css'

interface ModCardProps {
  is_only_client?: boolean
  name?: string
  desc?: string
  className?: string
  subs?: ModCardProps[]
  onContextMenu?: MouseEventHandler<HTMLDivElement>
  style?: CSSProperties
}

export const ModCard = ({ is_only_client, name, desc, subs, className, style, onContextMenu }: ModCardProps) => {
  return (
    <>
      <div className={s.wrapperMod}>
        <div onContextMenu={onContextMenu} style={style} className={clsx(s.mod, className)}>
          <p>
            {name}
            {desc && <Tip
              content={desc}
              config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip>}
          </p>
        </div>

        {is_only_client && <Tip
          content="Этот мод есть только на клиенте."
          config={{ placement: 'top' }}
        >
          {ref => <p ref={ref} className={s.onlyClient}>C</p>}
        </Tip>}

      </div>

      {subs && subs.map((mod: any) => (
        <ModCard
          className={s.subMod}
          key={mod.id}
          name={mod.name}
          is_only_client={mod.is_only_client}
          desc={mod.description}
        />
      ))}

    </>
  )
}