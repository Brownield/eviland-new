'use client'

import { useUnit } from 'effector-react'
import { $common } from '@/app/model'
import { useEffect, useState } from 'react'
import s from '@/app/(common)/page.module.css'
import { ServerCard } from '../ServerCard'

interface ModPack {
  id: number,
  version: string
}

type ModPacksType = Record<string, ModPack[]>

export function ModPacks() {
  const { mod_packs } = useUnit($common)

  const [ arr, setArr ] = useState<ModPacksType>({})

  useEffect(() => {

    if (!mod_packs) return

    let obj: ModPacksType = {}

    mod_packs?.list.map((mod_pack: ModPack) => {

      if (obj[mod_pack.version]) {
        obj[mod_pack.version]?.push(mod_pack)
      } else {
        obj[mod_pack.version] = [ mod_pack ]
      }

      return null
    })

    setArr(obj)
  }, [ mod_packs ])

  return mod_packs && Object.values(arr).map((version_mod_packs, i: number) => {
    let version = Object.keys(arr)[i]
    return (
      <div key={version}>
        <div className={s.version}>
          <hr />
          <span>{version}</span>
        </div>
        {version_mod_packs.map((mod_pack: ModPack) => <ServerCard key={mod_pack.id} st={mod_pack} />)}
      </div>
    )
  })
}