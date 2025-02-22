'use client'

import { useTransition, animated } from 'react-spring'
import { useUnit } from 'effector-react'
import { $common } from '../../model'
import { ReactNode } from 'react'
import { useClient } from '@/app/lib/hooks'

interface ModPacksListProps {
  className?: string,
  children: ReactNode | ((mpd_pack: any) => ReactNode)
}

export const ModPacksList = ({ className, children }: ModPacksListProps) => {

  const { mod_packs } = useUnit($common)
  const isClient = useClient()

  const transition = useTransition(mod_packs?.list, {
    trail: 300 / mod_packs?.list?.length,
    from: { opacity: 0, scale: 0 },
    enter: { opacity: 1, scale: 1 },
    leave: { opacity: 0, scale: 0 }
  })

  return isClient && transition((style, mod_pack) => (
    <animated.div
      key={mod_pack.id}
      style={style}
      className={className}
    >
      {typeof children === 'function' ? children(mod_pack) : children}
    </animated.div>
  ))
}