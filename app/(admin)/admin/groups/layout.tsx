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
          { path: '/admin/groups', end: true, name: 'Состав проекта' },
          { path: '/admin/groups/edit', name: 'Изменение групп' }
        ]}
      />

      {children}
    </>
  )
}