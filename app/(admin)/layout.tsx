import React from 'react'
import { ChangeCoins } from '@/app/(admin)/_modals/ChangeCoins'
import { AddAccessRight } from '@/app/(admin)/_modals/AddAccessRight'
import { AddRoleModal } from '@/app/(admin)/_modals/AddRoleModal'
import { ShopItem } from '@/app/(admin)/_modals/ShopItem'
import { CreateMod } from '@/app/(admin)/_modals/CreateMod'
import { CreateKit } from '@/app/(admin)/_modals/CreateKit'
import { CreateKitItem } from '@/app/(admin)/_modals/CreateKitItem'
import { GiveServerAccess } from '@/app/(admin)/_modals/GiveServerAccess'

export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <>
      {children}

      <ChangeCoins />
      <AddAccessRight />
      <AddRoleModal />
      <ShopItem />
      <CreateMod />
      <CreateKit />
      <CreateKitItem />
      <GiveServerAccess />
    </>
  )
}