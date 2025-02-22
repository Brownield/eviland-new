import s from './ConsoleContainer.module.css'
import { Console } from '@/app/(admin)/admin/server/[server_id]/_components/Console'
import { Manage } from '@/app/(admin)/admin/server/[server_id]/_components/Manage'
import { useEffect, useRef, useState } from 'react'
import { useConditionalPortal, useWebSocket } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { $server } from '@/app/(admin)/admin/server/[server_id]/model'
import {
  addChunk as addChunkEvent,
  reset as resetEvent
} from '@/app/(admin)/admin/server/[server_id]/_components/Console/model'

type Props = {
  mod_pack_name: string
  postfix: string
}

export const ConsoleContainer = ({ mod_pack_name, postfix }: Props) => {

  const [ isFully, setIsFully ] = useState(false)

  const Container = useConditionalPortal(isFully)

  const [ isConnected, setIsConnected ] = useState<boolean>(false)

  const result = useUnit($server)
  const addChunk = useUnit(addChunkEvent)
  const reset = useUnit(resetEvent)

  const ws = useWebSocket(result.socket?.url)

  const cleanUp = () => {
    reset()
    ws?.close()
    setIsConnected(false)
  }

  useEffect(() => {
    if (!result?.status?.canViewConsole) {
      cleanUp()
      return
    }

    ws.onopen = () => {
      ws.send(JSON.stringify({
        access_token: result.socket?.access_token,
        server_id: result.id,
        rows: 100
      }))
      setIsConnected(true)
    }

    ws.onmessage = ({ data }: any) => {

      try {
        let json = JSON.parse(data)

        if (json) return
      } catch (e) {
      }

      addChunk(data)
    }

    ws.onclose = cleanUp
    return cleanUp
  }, [ result?.status?.canViewConsole ])

  return (
    <Container>
      <div className={isFully ? s.fullscreen : s.console}>
        <h3>Онлайн консоль {mod_pack_name} {postfix}</h3>

        <Console
          isFully={isFully}
          isConnected={isConnected}
          toggleFullScreen={() => setIsFully(f => !f)}
        />

        <Manage server_id={result.id} status={result.status} />
      </div>
    </Container>
  )
}