import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function AdminLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: { username: string }
}>) {
  return (
    <>
      <ContextMenu
        points={[
          {
            name: 'Основное',
            path: '/admin/user/' + params.username,
            end: true
          },
          {
            name: 'Платежи',
            path: '/admin/user/' + params.username + '/payments'
          },
          {
            name: 'Сессии',
            path: '/admin/user/' + params.username + '/sessions'
          },
          {
            name: 'Роли',
            path: '/admin/user/' + params.username + '/roles'
          },
          {
            name: 'Права доступа',
            path: '/admin/user/' + params.username + '/rights'
          }
        ]}
      />

      {children}
    </>
  )
}