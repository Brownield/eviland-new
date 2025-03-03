import { ContextMenu } from '@/app/_components/ContextMenu'
import React from 'react'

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
          { path: '/account/settings/privacy', name: 'Приватность' }
        ]}
      />

      {children}
    </>
  )

}