'use client'

import s from './ListItems.module.css'
import { IItem, ItemCard } from '../ItemCard'
import { animated, useSpring, useTransition } from 'react-spring'
import { ReactNode, useRef } from 'react'
import { StateShopItemModal } from '@/app/(common)/_modals/ShopItem/model'

interface IListItems {
  list: IItem[]
  loading: boolean
  currency: number
  mod_pack_id: number
  openItem: (payload: StateShopItemModal) => void
}

export const ListItems = ({ list, loading, currency, openItem, mod_pack_id }: IListItems) => {

  const transition = useTransition(loading ? [] : list, {
    trail: 15,
    from: { opacity: 0, scale: 0 },
    enter: { opacity: 1, scale: 1 },
    keys: item => item.id
  })

  return (
    <div className={s.container}>
      {transition((style, item) => item && (
        <Animated key={item.id} style={style}>
          <ItemCard
            mod_pack_id={mod_pack_id}
            openItem={openItem}
            item={item}
            loading={loading}
            currency={currency}
          />
        </Animated>
      ))}
    </div>
  )
}

const Animated = ({ style, children }: { style: any, children: ReactNode }) => {

  const cardRef = useRef<any>(null)

  const config = {
    tension: 120,
    friction: 14
  }

  const [ { xys, zIndex }, api ] = useSpring(() => ({ xys: [ 0, 0, 1 ], zIndex: 1, config }))

  const handleMouseLeave = () => {
    api.set({
      zIndex: 1
    })
    api.start({
      xys: [ 0, 0, 1 ]
    })
  }

  const handleMouseMove = (e: any) => {
    const rect = cardRef.current.getBoundingClientRect()
    api.set({
      zIndex: 2
    })
    api.start({
      xys: calc(e.clientX, e.clientY, rect)
    })
  }

  const calc = (x: any, y: any, rect: any) => [
    -(y - rect.top - rect.height / 2) / 5,
    (x - rect.left - rect.width / 2) / 5,
    1.03
  ]

  const trans = (x: any, y: any, s: any) =>
    `perspective(600px) rotateX(${x}deg) rotateY(${y}deg) scale(${s})`

  return (
    <animated.div
      className={s.item}
      ref={cardRef}
      style={{ ...style, transform: xys.to(trans), zIndex: zIndex }}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {children}
    </animated.div>
  )
}