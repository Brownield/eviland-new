import React from 'react'
import { Menu } from '@/app/_components/Menu'
import { Footer } from '@/app/_components/Footer'

import s from './layout.module.css'

export default function CommonLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Menu />
      <main className={s.content}>
        {children}
      </main>
      <Footer />
    </>
  )
}