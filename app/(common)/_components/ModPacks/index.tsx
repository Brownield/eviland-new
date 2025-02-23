'use client'

import s from '@/app/(common)/page.module.css'
import { $common } from '@/app/model'
import { useUnit } from 'effector-react'
import { useEffect, useState } from 'react'
import { ServerCard } from '../ServerCard'

interface Server {
  id: number,
  gameVersion: string
}

type ServersType = Record<string, Server[]>

export function ModPacks() {
  const { servers } = useUnit($common)

  const [arr, setArr] = useState<ServersType>({})

  useEffect(() => {

    if (!servers) return

    let obj: ServersType = {}

    servers?.list.map((server: Server) => {

      if (obj[server.gameVersion]) {
        obj[server.gameVersion]?.push(server)
      } else {
        obj[server.gameVersion] = [server]
      }

      return null
    })

    setArr(obj)
  }, [servers])

  return servers && Object.values(arr).map((version_servers, i: number) => {
    let version = Object.keys(arr)[i]
    return (
      <div key={version}>
        <div className={s.version}>
          <hr />
          <span>{version}</span>
        </div>
        {version_servers.map((server: Server) => <ServerCard key={server.id} st={server} />)}
      </div>
    )
  })
}