'use client'

import s from './SocialLink.module.css'
import { ReactNode } from 'react'
import { Tip } from '@/app/_components/Tip'

interface SocialLinkProps {
  tooltip: string,
  href: string,
  icon: ReactNode
}

export const SocialLink = ({ tooltip, href, icon }: SocialLinkProps) => {
  return (
    <Tip
      className={s.tip} content={(
      <div>{tooltip}</div>
    )} config={{ placement: 'top', delayHide: 0, interactive: false }}
    >
      {ref => (
        <a
          href={href} target="_Blank" rel="noreferrer noopener" ref={ref}
          className={s.social}
        >
          {icon}
          {icon}
        </a>
      )}
    </Tip>
  )
}