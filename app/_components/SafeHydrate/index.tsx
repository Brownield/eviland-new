import dynamic from 'next/dynamic'
import { PropsWithChildren } from 'react'

const SafeHydrate = (props: PropsWithChildren) => props.children

export default dynamic(() => Promise.resolve(SafeHydrate), {
  ssr: false
})