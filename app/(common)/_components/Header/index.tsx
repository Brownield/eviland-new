'use client'

import { useEffect, useState } from 'react'
import { Content } from './content'
import s from './header.module.css'

const Header = () => {

  const [ scroll, setScroll ] = useState(0)

  const handleScroll = () => setScroll(window.scrollY)

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={s.header}>


      <Content scroll={scroll} />

    </header>
  )
}

export default Header