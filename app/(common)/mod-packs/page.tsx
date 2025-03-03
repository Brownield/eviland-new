import { ContainerList } from '@/app/(common)/mod-packs/components/ContainerList'
import { ParallaxTop } from '@/app/_components/ParallaxTop'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Наши сборки и серверы'
}

export default function ModPacksPage() {
  return (
    <>
      <ParallaxTop height="370px" image="">
        <h1>Определи свою реальность</h1>
        <h2>У нас есть сборки на любой вкус</h2>
      </ParallaxTop>

      <ContainerList />
    </>
  )
}