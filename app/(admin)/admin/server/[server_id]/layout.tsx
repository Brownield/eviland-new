import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function ServerLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: { server_id: number }
}>) {
  return (
    <>
      <ContextMenu toBack='/admin/mod-packs' points={[
        { path: '/admin/server/' + params.server_id, end: true, name: 'Онлайн консоль' },
        { path: '/admin/server/' + params.server_id + '/manage', name: 'Настройки' },
        { path: '/admin/server/' + params.server_id + '/properties', name: 'Properties' },
        { path: '/admin/server/' + params.server_id + '/access', name: 'Доступ' }
      ]}/>

      {children}
    </>
  )
}