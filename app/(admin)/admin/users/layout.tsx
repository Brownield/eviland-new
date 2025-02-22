import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function UserLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ContextMenu
        points={[
          { path: '/admin/users', name: 'Статистики', end: true },
          { path: '/admin/users/search', name: 'Поиск игроков' },
          { path: '/admin/users/last', name: 'Последние регистрации' }
        ]}
      />

      {children}
    </>
  )
}