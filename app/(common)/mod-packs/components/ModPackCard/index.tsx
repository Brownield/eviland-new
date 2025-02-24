import Link from 'next/link'
import { Circle } from '@/app/_components/Circle'
import { ServerStatusLap } from '@/app/(common)/mod-packs/components/ServerStatusLap'

import s from './ModPackCard.module.css'

export const ModPackCard = ({ servers }: { servers: any }) => {
  return (
    <Link href={'/mod-packs/' + servers.name} className={s.item}>
      <div className={s.online}>
        <Circle
          text={'0'}
          color={servers.color}
          percent={0 / 0 * 100}
          size={70}
          circRadius={28}
          circSize={34}
          strokeOffset={208}
          width={8}
          fontSize={17}
        />
      </div>
      <div>
        <h3 className={s.title}>{servers.name}</h3>
        <p className={s.description}>{servers.description}</p>
        {servers.type ? (
          <p>
            {servers.type[0]?.title + ' '}
            {servers.version}
          </p>
        ) : null}

        {servers.length > 1 ? <div className={s.servers}>

          {servers.servers.map((server: any) =>
            <div key={server.id} className={s.server}>
              <ServerStatusLap status={server.status} />
              <p>{servers.short} {server.postfix}</p>
            </div>
          )}

        </div> : null}
      </div>
    </Link>
  )
}