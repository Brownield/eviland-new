import { ChangePassword } from '@/app/(common)/_modals/ChangePassword'
import { Complaint } from '@/app/(common)/_modals/Complaint'
import { Confirm } from '@/app/(common)/_modals/Confirm'
import { Donate } from '@/app/(common)/_modals/Donate'
import { GiftCode } from '@/app/(common)/_modals/GiftCode'
import { Replenishment } from '@/app/(common)/_modals/Replenishment'
import { ShopItem } from '@/app/(common)/_modals/ShopItem'
import { ShopKit } from '@/app/(common)/_modals/ShopKit'
import { TotpDisable } from '@/app/(common)/_modals/TotpDisable'
import { TotpEnable } from '@/app/(common)/_modals/TotpEnable'
import { TotpRecovery } from '@/app/(common)/_modals/TotpRecovery'
import { UploadImage } from '@/app/(common)/_modals/UploadImage'
import { MainLoader } from '@/app/_components/MainLoader'
import { main } from '@/app/font/main'
import { clsx } from 'clsx'
import React from 'react'
import './globals.css'

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="ru" className={clsx(main.className, main.variable)}>

    <head>
      <link rel="icon" type="image/png" href="/favicon.png" />

      <title>Eviland.ru - открой Minecraft заново</title>

    </head>

    <body>

    <MainLoader />

    {children}

    <Replenishment />
    <GiftCode />
    <Confirm />
    <TotpEnable />
    <TotpRecovery />
    <TotpDisable />
    <ChangePassword />
    <ShopKit />
    <ShopItem />
    <Donate />
    <UploadImage />
    <Complaint />

    </body>
    </html>
  )
}
