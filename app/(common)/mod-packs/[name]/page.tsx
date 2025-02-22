import { modPackFx } from '@/app/lib/requests/common'

import s from './page.module.css'
import { Property } from '@/app/_components/Property'
import { ServerType } from '@/app/(common)/mod-packs/components/ServerType'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default async function ModPackPage({ params }: { params: { name: string } }) {

  const { version, name, about, type } = await modPackFx(params.name)

  return (
    <AnimatedDiv>
      <h1 className={s.title}>{name} {version}</h1>

      <p className={s.description}>{about}</p>
      <div className={s.featuresContainer}>
        <div className={s.features}>
          <h3>Информация</h3>
          <Property
            title="Тип сервера"
            value={<>{type?.title} {type?.description ? <ServerType type={type} /> : null}</>}
            condition={type}
          />
          <Property
            title="Версия игры"
            value={'Minecraft ' + version}
          />
        </div>
      </div>
    </AnimatedDiv>
  )
}

export async function generateMetadata({ params }: { params: { name: string } }) {
  return {
    title: 'Информация о сборке ' + params.name
  }
}