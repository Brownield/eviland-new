'use client'

import s from './Page.module.css'
import { ModCard } from '../ModCard'
import { useCallback, useRef, useState } from 'react'
import { useCursorPosition, useOnClickOutside } from '@/app/lib/hooks'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export const Page = ({ mods, version }: { mods: any, version: string }) => {

  const alphabet = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ]

  const [ anchorPoint, setAnchorPoint ] = useState({ x: 0, y: 0 })
  const [ mod, setMod ] = useState<any>({})
  const [ show, setShow ] = useState(false)

  const [ x, y ] = useCursorPosition()

  const onContextMenu = useCallback((event: Event, mod: any) => {
    event.preventDefault()
    setAnchorPoint({
      x: x,
      y: y
    })
    setMod(mod)
    setShow(true)
  }, [ setAnchorPoint, setShow, x, y, setMod ])

  const search = () => {
    let str = mod?.name + ' minecraft mod CurseForge ' + version
    window.open('https://www.google.ru/search?q=' + str.split(' ').join('+'), '_Blank')
  }
  const onClick = () => {
    navigator.clipboard.writeText(mod?.id).then(r => null)
    setShow(false)
  }

  const ref = useRef<HTMLDivElement>(null)
  useOnClickOutside([ ref ], () => setShow(false), 'mousedown')

  return (
    <AnimatedDiv>
      <h3>Игровая сборка</h3>

      <p className={s.desc}>Мы создаём сборки, которые уникальны для каждого сервера, все моды, установленные на наши
        сервера идеально сочетаются и предоставляют особенный игровой опыт.</p>

      {show ? (
        <div
          ref={ref}
          onContextMenu={e => e.preventDefault()}
          onClick={onClick}
          className={s.contextMenu}
          style={{ top: anchorPoint.y, left: anchorPoint.x }}
        >
          <p onClick={search} className={s.contextLink}>Найти в Google</p>
        </div>
      ) : null}

      <div className={s.mods}>
        {alphabet.map((char: string) => {

          let array = mods.filter((mod: any) => mod.name.toUpperCase().startsWith(char))

          return array.length > 0 && <div key={char} className={s.charredBlock}>
            <span className={s.filter}>{char}</span>
            {array.map((mod: any) => (
              <ModCard
                key={mod.id}
                onContextMenu={(e: any) => onContextMenu(e, mod)}
                name={mod.name}
                desc={mod.description}
                is_only_client={mod.is_only_client}
                subs={mod.subs}
              />
            ))}
          </div>
        })}
      </div>
    </AnimatedDiv>
  )
}