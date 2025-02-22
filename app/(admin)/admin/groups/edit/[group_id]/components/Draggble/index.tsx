'use client'

import React, { useRef } from 'react'
import { animated, useSprings } from 'react-spring'
import { useDrag } from 'react-use-gesture'

import { clamp } from '@/app/lib/funcs/clamp'
import { move } from '@/app/lib/funcs/move'
import { diff } from '@/app/lib/funcs/diff'

import { Close, VerticalTone } from '@/app/assets'

import s from './Draggble.module.css'

const fn = (order: number[], active = false, originalIndex = 0, curIndex = 0, y = 0) => (index: number) =>
  active && index === originalIndex ? {
    y: curIndex * 43 + y,
    scale: 1.05,
    zIndex: 1,
    immediate: (key: string) => key === 'y' || key === 'zIndex'
  } : {
    y: order.indexOf(index) * 43,
    scale: 1,
    zIndex: 0,
    immediate: false
  }

interface DraggbleProps<T> {
  items: T[]
  resortHandler: (i: T[]) => void
  deleteHandler: (id: number) => void
  hoverHandler: (i: T) => void
}

interface GenericProps {
  desc: string
  id: number
}

export const Draggble = <T extends GenericProps>({
  items,
  deleteHandler,
  resortHandler,
  hoverHandler
}: DraggbleProps<T>) => {

  const order = useRef([...Array(items.length).keys()])
  const [ springs, api ] = useSprings(items.length, fn(order.current), [ items ])

  const bind = useDrag(({ args: [ index ], active, movement: [ , y ] }) => {
    const curIndex = order.current.indexOf(index)
    const newIndex = clamp(Math.round((curIndex * 76 + y) / 76), 0, items.length - 1)
    const newOrder = move(order.current, curIndex, newIndex)
    api.start(fn(newOrder, active, index, curIndex, y))

    if (!active && !diff(order.current, newOrder)) {
      resortHandler(newOrder.map((ix: number) => {
        return items[ix]
      }))
    }

    if (!active) order.current = newOrder
  })

  return springs?.map(({ zIndex, y, scale }, i) => (
    <animated.div
      className={s.groupRight}
      key={i}
      style={{ zIndex, y, scale }}
      onMouseEnter={() => hoverHandler(items[i])}
      title={'Id записи:' + items[i].id}
    >
      <div {...bind(i)} className={s.hoverIcon}>
        <VerticalTone />
      </div>
      <p className={s.desc}>{items[i].desc}</p>
      <div className={s.icon} onClick={() => deleteHandler(items[i].id)}><Close /></div>
    </animated.div>
  ))
}