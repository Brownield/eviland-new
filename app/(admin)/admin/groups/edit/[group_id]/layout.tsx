'use client'

import React, { useEffect } from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'
import { useUnit } from 'effector-react'
import { getGroupQuery } from '@/app/(admin)/admin/groups/edit/[group_id]/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function GroupEditLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: { group_id: number }
}>) {

  const { start: get, data } = useUnit(getGroupQuery)

  useEffect(() => {
    get(params.group_id)
  }, [ params, get ])

  return (
    <AnimatedDiv>
      <ContextMenu
        toBack="/admin/groups/edit"
        points={[
          { path: '/admin/groups/edit/' + params.group_id, end: true, name: 'Группа' },
          { path: '/admin/groups/edit/' + params.group_id + '/rights', name: 'Права донат-магазина' }
        ]}
      />

      {data && children}
    </AnimatedDiv>
  )
}