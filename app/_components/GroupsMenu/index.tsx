'use client'

import { DownArrow } from '../../assets'
import React, { useEffect, useState } from 'react'

import s from './GroupsMenu.module.css'
import { clsx } from 'clsx'
import { ActiveLink } from '../ActiveLink'
import { useUnit } from 'effector-react'
import { $common } from '../../model'
import { useClient } from '../../lib/hooks'

export const GroupsMenu = () => {

  const { mod_packs } = useUnit($common)

  const [ active, setActive ] = useState(false)
  const [ classes, setClasses ] = useState('')

  let timeout: NodeJS.Timeout

  const closeTooltip = () => {
    timeout = setTimeout(() => {
      setActive(false)
      setClasses('')
    }, 100)
  }

  const openTooltip = () => {
    clearTimeout(timeout)
    setActive(true)
  }

  useEffect(() => {
    if (!active) return

    setTimeout(() => setClasses(s.enterToAnimation), 5)
  }, [ active ])

  const isClient = useClient()

  return (
    <div className={s.wrapper}>
      <div
        className={s.donate}
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltip}
      >
        <p className={s.link}>Привилегии</p>

        <DownArrow />
      </div>

      <div
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltip}
        className={clsx([ s.tooltip, active && [ s.enterAnimation, classes ] ])}
        style={{ display: (active ? 'block' : 'none') }}
      >
        <div className={s.content}>
          <div className={s.scrollBlock}>
            {isClient && mod_packs.list.map(mod_pack => (
              <ActiveLink
                className={s.card}
                href={'/shop/donate/' + mod_pack.name}
                onClick={closeTooltip}
                key={mod_pack.id}
              >
                <p>{mod_pack.name} {mod_pack.version}</p>
              </ActiveLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}