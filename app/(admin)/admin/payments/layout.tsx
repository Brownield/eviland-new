import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function PaymentLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>

      <ContextMenu
        points={[
          { path: '/admin/payments', name: 'Общее', end: true },
          { path: '/admin/payments/last', name: 'Последние платежи' },
          { path: '/admin/payments/reports', name: 'Отчёты по месяцам' }
        ]}
      />

      {children}
    </div>
  )
}