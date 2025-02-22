import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function AccountLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ContextMenu
        points={[
          { path: '/account/voting', name: 'Общее', end: true },
          { path: '/account/voting/shop', name: 'Магазин' }
        ]}
      />

      {children}
    </>
  )
}