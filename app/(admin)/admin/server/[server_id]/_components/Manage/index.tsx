'use client'

import s from './Manage.module.css'
import { FormEvent, memo, useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/Input'
import { $focused, executeCommandQuery } from './model'
import { clsx } from 'clsx'
import { StartButton } from '../StartButton'
import { StopButton } from '../StopButton'
import { RestartButton } from '@/app/(admin)/admin/server/[server_id]/_components/RestartButton'

type ManageProps = {
  server_id: number,
  status: any
}

export const Manage = memo(function MemoizedManage({ server_id, status }: ManageProps) {

  const { start: execute, pending, data: dataExecute } = useUnit(executeCommandQuery)

  const [ command, setCommand ] = useState('')

  useEffect(() => {
    if (dataExecute?.type === 'success') setCommand('')
  }, [ dataExecute ])

  const executeCommand = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault()

    execute({ server_id: server_id, command: command })
  }

  const focused = useUnit($focused)

  return (
    <div className={clsx(s.overlay, pending && s.disabled)}>

      {status?.canStop && <StopButton server_id={server_id} />}
      {status?.canStart && <StartButton server_id={server_id} />}
      {status?.canRestart && <RestartButton server_id={server_id} />}

      <form className={s.commandExecute} onSubmit={executeCommand}>
        <Input
          focusOnMount={focused}
          disabled={!status?.canExecuteCommand || pending}
          value={command}
          disablePadding
          onChange={e => setCommand(e.target.value)}
          classNameOverlay={s.overlayInput}
          placeholder="Введите команду для выполнения"
        />
        <Button
          type="submit"
          loading={pending}
          disabled={!status?.canExecuteCommand}
          className={s.executeCommand}
        >
          Выполнить
        </Button>
      </form>
    </div>
  )
}, (prev, next) => JSON.stringify(prev) === JSON.stringify(next))