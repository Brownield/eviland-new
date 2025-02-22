import React from 'react'
import { ContextMenu } from '@/app/_components/ContextMenu'

export default function ModPackLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: { mod_pack_id: number }
}>) {
  return (
    <>
      <ContextMenu
        toBack="/admin/mod-packs" points={[
        { path: '/admin/mod-packs/' + params.mod_pack_id, end: true, name: 'Основные настройки' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/shop', name: 'Онлайн магазин' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/distribution', name: 'Дистрибуция' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/profiles', name: 'Профили' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/kits', name: 'Наборы' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/mods', name: 'Моды' },
        { path: '/admin/mod-packs/' + params.mod_pack_id + '/feedbacks', name: 'Фидбек' }
      ]}
      />

      {children}
    </>
  )
}