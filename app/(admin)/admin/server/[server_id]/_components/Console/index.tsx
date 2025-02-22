'use client'

import s from './Console.module.css'
import Ansi from 'ansi-to-react'
import React, { useEffect, useImperativeHandle, useRef } from 'react'

import './colors.css'
import { ServerStatusLap } from '@/app/(common)/mod-packs/components/ServerStatusLap'
import { useDebounce } from '@/app/lib/hooks'
import { ForceStopButton } from '@/app/(admin)/admin/server/[server_id]/_components/ForceStopButton'
import { useUnit } from 'effector-react'
import { $server } from '@/app/(admin)/admin/server/[server_id]/model'
import {
  $chunks as $chunksArray, addChunk,
  reset as resetEvent
} from './model'
import { Clear, FullScreenEnter, FullScreenExit } from '@/app/assets'
import { clsx } from 'clsx'

export const Console = ({ toggleFullScreen, isConnected, isFully }: {
  toggleFullScreen: () => void,
  isConnected: boolean,
  isFully: boolean
}) => {

  const reset = useUnit(resetEvent)
  const $chunks = useUnit($chunksArray)
  const result = useUnit($server)

  const [ debouncedChunks ] = useDebounce<string[]>($chunks, 100)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (element) {
      element.scrollTop = element.scrollHeight
    }
  }, [ debouncedChunks ])

  return (
    <div>
      <div className={s.laps}>
        <div>
          <ServerStatusLap status={isConnected ? 1 : 2} />
          {isConnected ? 'Соединено' : 'Не соединено'}
        </div>
        <div>
          <ServerStatusLap status={result.status?.type} />
          {result.status?.name}
        </div>

        {result.status?.canViewConsole && <div
          className={s.clear} onClick={() => {
          reset()
          addChunk('Консоль очищена, вы можете перезагрузить страницу, чтобы заново загрузить лог. Новые данные появятся ниже.')
        }}
        >
          <Clear />
          Очистить
        </div>}

        <ForceStopButton />

        <div className={s.fullscreen} onClick={toggleFullScreen}>
          {isFully ? <FullScreenExit /> : <FullScreenEnter />}
        </div>
      </div>
      <div ref={containerRef} className={clsx(s.console, isFully && s.fully)}>
        {result.status?.canViewConsole ? debouncedChunks.map((line, index) => (
          <Ansi key={index} linkify className="code" useClasses>
            {line}
          </Ansi>
        )) : (
          <div className={s.closed}>
            <h4>Консоль недоступна</h4>
            <p>Статус сервера: {result.status?.name}</p>
          </div>
        )}
      </div>
    </div>
  )
}