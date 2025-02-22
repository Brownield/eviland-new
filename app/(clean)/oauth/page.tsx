'use client'

import s from './page.module.css'
import { useUnit } from 'effector-react'
import { acceptOAuthQuery, getOAuthQuery } from '@/app/(clean)/oauth/model'
import { useEffect } from 'react'
import { $common } from '@/app/model'
import { base64encode } from '@/app/lib/misc/base64encode'
import { useRouter, useSearchParams } from 'next/navigation'
import { Success } from '@/app/(clean)/oauth/components/Success'
import { Page } from '@/app/(clean)/oauth/components/Page'
import { useClient } from '@/app/lib/hooks'
import dynamic from 'next/dynamic'

function OAuthPage() {

  const { session, loading } = useUnit($common)
  const searchParams = useSearchParams()

  const { data: acceptData } = useUnit(acceptOAuthQuery)

  const router = useRouter()

  useEffect(() => {
    if (!loading && !session) router.push(
      '/login?redirect=' + base64encode('/oauth?' + searchParams.toString())
    )
  }, [ loading, session ])

  const { data } = useUnit(getOAuthQuery)

  return (
    <div className={s.overlay}>
      <div className={s.block}>

        {acceptData?.redirect ? (
          <Success link={acceptData.redirect} username={session.username} client={data.name} />
        ) : (
          <Page />
        )}
      </div>
    </div>
  )
}

export default dynamic(() => Promise.resolve(OAuthPage), {
  ssr: false
})