import Image from 'next/image'
import s from './backgroud.module.css'

export const Background = ({ scroll }: { scroll: number }) => {

  return (
    <>
      <div
        className={s.background}
        style={{
          transform: 'translate3d(0px, ' + scroll / 2 + 'px, 0px)'
        }}
      >
        <Image src='/bg.png' alt='logo' width={100} height={100} />
      </div>
    </>
  )
}