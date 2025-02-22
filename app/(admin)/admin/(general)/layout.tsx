import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>

      <ContextMenu
        points={[
          { path: '/admin', name: 'Главная', end: true },
          { path: '/admin/variables', name: 'Глобальные переменные' },
          { path: '/admin/environment', name: 'Окружение' }
        ]}
      />

      {children}
    </>
  )
}