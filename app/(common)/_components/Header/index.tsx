'use client'

import { useEffect, useState } from 'react'
import s from './header.module.css'
import { Background } from './background'
import { Content } from './content'

const Header = () => {

  const [ scroll, setScroll ] = useState(0)

  const handleScroll = () => setScroll(window.scrollY)

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={s.header}>

      <Background scroll={scroll} />

      <Content scroll={scroll} />

    </header>
  )
}

export default Header