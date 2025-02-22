import s from './PageWrapper.module.css'
import { clsx } from 'clsx'
import { ReactNode } from 'react'

interface PageWrapperProps {
  children: ReactNode,
  className?: string,
  width?: number | false
}

export const PageWrapper = ({ children, className, width = false }: PageWrapperProps) => {
  return (
    <div
      style={width ? { maxWidth: width + 'px' } : undefined}
      className={clsx(s.wrapper, className)}
    >
      {children}
    </div>
  )
}