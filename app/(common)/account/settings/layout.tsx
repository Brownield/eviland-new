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
          { path: '/account/settings', name: 'Общее', end: true },
          { path: '/account/settings/secure', name: 'Безопасность' },
          { path: '/account/settings/integrations', name: 'Интеграции' },
          { path: '/account/settings/notifications', name: 'Уведомления' },
          { path: '/account/settings/privacy', name: 'Приватность' }
        ]}
      />

      {children}
    </>
  )

}