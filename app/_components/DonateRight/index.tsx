import s from './DonateRight.module.css'
import { CheckMark, Info } from '../../assets'
import { Tip } from '../Tip'
import { CSSProperties } from 'react'
import { regexParse } from '@/app/lib/string/regexParse'
import { clsx } from 'clsx'

interface DonateRightProps {
  title: string
  image?: string
  about?: string
  color?: number
  style?: CSSProperties
}

export const DonateRight = ({ title, color, style, about, image }: DonateRightProps) => {
  return (
    <div className={clsx(s.overlay, s[('color' + color) as 'color1' | 'color2' | 'color3'])} style={style}>
      <div className={s.svg}>
        <CheckMark />
      </div>
      <p>{regexParse({
        pattern: /\/\w+/g,
        decorator: (match: string) => <span key={match} className={s.command}>{match}</span>,
        input: title
      })} {about || image ? (
        <Tip
          content={(
            <div>
              {about && <div className={s.text}>{about.split('\n').map(str => <p key={str}>{str}</p>)}</div>}
              {image && <img className={s.image} src={image} alt="Right custom" />}
            </div>
          )} config={{ placement: 'top' }}
        >
          {ref => <div ref={ref} className={s.info}><Info /></div>}
        </Tip>
      ) : null}</p>
    </div>
  )
}