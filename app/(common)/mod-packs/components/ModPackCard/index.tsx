import Link from 'next/link'
import { Circle } from '@/app/_components/Circle'
import { ServerStatusLap } from '@/app/(common)/mod-packs/components/ServerStatusLap'

import s from './ModPackCard.module.css'

export const ModPackCard = ({ mod_pack }: { mod_pack: any }) => {
  return (
    <Link href={'/mod-packs/' + mod_pack.name} className={s.item}>
      <div className={s.online}>
        <Circle
          text={mod_pack.online.current}
          color={mod_pack.color}
          percent={mod_pack.online.current / mod_pack.online.maximum * 100}
          size={70}
          circRadius={28}
          circSize={34}
          strokeOffset={208}
          width={8}
          fontSize={17}
        />
      </div>
      <div>
        <h3 className={s.title}>{mod_pack.name}</h3>
        <p className={s.description}>{mod_pack.description}</p>
        {mod_pack.type ? (
          <p>
            {mod_pack.type?.title + ' '}
            {mod_pack.version}
          </p>
        ) : null}

        {mod_pack.servers.length > 1 ? <div className={s.servers}>

          {mod_pack.servers.map((server: any) =>
            <div key={server.id} className={s.server}>
              <ServerStatusLap status={server.status} />
              <p>{mod_pack.short} {server.postfix}</p>
            </div>
          )}

        </div> : null}
      </div>
    </Link>
  )
}