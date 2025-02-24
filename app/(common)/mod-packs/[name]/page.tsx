import { modPackFx } from '@/app/lib/requests/common'

import { ServerType } from '@/app/(common)/mod-packs/components/ServerType'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Property } from '@/app/_components/Property'
import s from './page.module.css'

export default async function ModPackPage({ params }: { params: { name: string } }) {

  const { gameVersion, name, about, type } = await modPackFx(params.name)
  console.log('111', type)
  return (
    <AnimatedDiv>
      <h1 className={s.title}>{name} {gameVersion}</h1>

      <p className={s.description}>{about}</p>
      <div className={s.featuresContainer}>
        <div className={s.features}>
          <h3>Информация</h3>
          <Property
            title="Тип сервера"
            value={<>{type[0]?.title} {type[0]?.description ? <ServerType type={type[0]} /> : null}</>}
            condition={type[0]}
          />
          <Property
            title="Версия игры"
            value={'Minecraft ' + gameVersion}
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