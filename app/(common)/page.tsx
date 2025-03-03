import { ModPacks } from '@/app/(common)/_components/ModPacks'
import { ProjectFacts } from '@/app/(common)/_components/ProjectFacts'
import { SocialLink } from '@/app/(common)/_components/SocialLink'
import { Avatar } from '@/app/_components/Avatar'
import { Discord, VK } from '@/app/assets'
import { mainFx } from '@/app/lib/requests/common'
import dynamic from 'next/dynamic'
import s from './page.module.css'

const Header = dynamic(() => import('@/app/(common)/_components/Header'), {
  ssr: false
})

export default async function MainPage() {

  const { monitorings, voting } = await mainFx()

  return (
    <>
      <Header />

      <main>
        <div className={s.socials}>
          <div>
            <h3>Голосуй за нас!</h3>

            <div className={s.links}>
              {monitorings.map((mon: {
                photo: string,
                name: string,
                url: string,
              }) => (
                mon.photo ? (
                  <SocialLink
                    key={mon.photo}
                    tooltip={'Нажмите, чтобы перейти в мониторинг ' + mon.name}
                    href={mon.url}
                    icon={<img alt={mon.name} src={mon.photo} />}
                  />
                ) : null
              ))}
            </div>
          </div>
          <div>
            <h3>Самые активные</h3>

            <div className={s.links}>
              {voting.map((user: { id: number, username: string }) => (
                <Avatar
                  key={user.id}
                  size={55}
                  className={s.avatar}
                  username={user.username}
                />
              ))}

              {voting.length < 1 ?
                <p className={s.miniTitle}>Голосование только началось, ещё никто не проголосовал, успей
                  скорее!</p> : null}
            </div>
          </div>
          <div>
            <h3>Мы в соцсетях</h3>

            <div className={s.links}>
              <SocialLink tooltip="Мы ВКонтакте" href="https://eviland.ru" icon={<VK />} />
              <SocialLink tooltip="Мы в Discord" href="https://eviland.ru" icon={<Discord />} />
            </div>
          </div>
        </div>

        <div className={s.mainOverlay}>

          <div className={s.articles}>
            <h1 className={s.title}>Последние новости</h1>


          </div>

          <aside className={s.modPacks}>
            <h1 className={s.title}>Игровые сервера</h1>

            <ModPacks />
          </aside>

        </div>

        <ProjectFacts />

      </main>
    </>
  )
}
