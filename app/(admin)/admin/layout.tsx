'use client'

import React, { useEffect } from 'react'
import { useUnit } from 'effector-react'
import { $commonAdmin, commonAdminQuery } from './model'
import { AbstractLoader } from '@/app/_components/AbstractLoader'

import s from './layout.module.css'
import { AdminLeftMenu } from './_components/AdminLeftMenu'
import { Stop } from '@/app/(admin)/admin/server/[server_id]/_modals/Stop'
import { Restart } from '@/app/(admin)/admin/server/[server_id]/_modals/Restart'
import SafeHydrate from '@/app/_components/SafeHydrate'
import { useLoad, useQueryError } from '@/app/lib/hooks'
import { AdminCommonError } from '@/app/lib/errors/AdminCommonError'

export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  useLoad(commonAdminQuery)

  const { pending } = useUnit($commonAdmin)
  const { isError, message } = useQueryError(commonAdminQuery)

  useEffect(() => {
    if (isError && message) {
      commonAdminQuery.reset()
      throw new AdminCommonError(message)
    }
  }, [ isError, message ])

  return (
    <SafeHydrate>
      <AbstractLoader pending={pending} />

      {!pending && !isError && <div className={s.overlay}>
        <AdminLeftMenu />

        <div className={s.content}>
          <div className={s.block}>
            {children}
          </div>
        </div>

        <Stop />
        <Restart />
      </div>}
    </SafeHydrate>
  )
}