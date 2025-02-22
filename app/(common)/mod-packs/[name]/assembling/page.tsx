import { modPackFx } from '@/app/lib/requests/common'
import { Page } from '@/app/(common)/mod-packs/[name]/assembling/components/Page'

export default async function ModPackPage({ params }: { params: { name: string } }) {

  const { mods, version } = await modPackFx(params.name)

  return <Page mods={mods} version={version} />
}

export async function generateMetadata({ params }: { params: { name: string } }) {
  return {
    title: 'Моды сборки ' + params.name
  }
}