
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { modPackOnlineFx } from '@/app/lib/requests/common'
import { decl } from '@/app/lib/string/decl'
import s from './page.module.css'

export default async function OnlinePage({ params }: { params: { name: string } }) {

  const { servers } = await modPackOnlineFx(params.name)

  return (
    <AnimatedDiv>
      {servers.map((server: any) => (
        <div key={server.id}>
          <h3>Онлайн на {params.name} {server.postfix}</h3>

          <p className={s.desc}>Сейчас на
            сервере {server.online.current} из {decl('{} игрок', '{} игрока', '{} игроков', server.online.maximum)}.</p>
        </div>
      ))}
    </AnimatedDiv>
  )
}

export async function generateMetadata({ params }: { params: { name: string } }) {
  return {
    title: 'Онлайн на ' + params.name
  }
}