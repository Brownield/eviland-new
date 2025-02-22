import './globals.css'
import React from 'react'
import { main } from '@/app/font/main'
import { MainLoader } from '@/app/_components/MainLoader'
import { Replenishment } from '@/app/(common)/_modals/Replenishment'
import { GiftCode } from '@/app/(common)/_modals/GiftCode'
import { Confirm } from '@/app/(common)/_modals/Confirm'
import { TotpEnable } from '@/app/(common)/_modals/TotpEnable'
import { TotpRecovery } from '@/app/(common)/_modals/TotpRecovery'
import { TotpDisable } from '@/app/(common)/_modals/TotpDisable'
import { ChangePassword } from '@/app/(common)/_modals/ChangePassword'
import { ShopKit } from '@/app/(common)/_modals/ShopKit'
import { ShopItem } from '@/app/(common)/_modals/ShopItem'
import { clsx } from 'clsx'
import { Donate } from '@/app/(common)/_modals/Donate'
import { UploadImage } from '@/app/(common)/_modals/UploadImage'
import { Complaint } from '@/app/(common)/_modals/Complaint'

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="ru" className={clsx(main.className, main.variable)}>

    <head>
      <link rel="icon" type="image/svg+xml" href="/public/favicon.svg" />
      <link rel="icon" type="image/png" href="/public/favicon.png" />
      <link rel="apple-touch-icon" href="/public/apple-touch-icon.png" />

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
