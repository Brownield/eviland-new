'use client'

import { useUnit } from 'effector-react'
import { $isOpen, closeTotpDisableModal, disableTotpQuery } from '@/app/(common)/_modals/TotpDisable/model'
import { Modal } from '@/app/_components/Modal'
import { useEffect, useState } from 'react'
import { InputCode } from '@/app/_components/InputCode'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'

import s from './TotpDisable.module.css'
import { useQueryError } from '@/app/lib/hooks'

export const TotpDisable = () => {
  const close = useUnit(closeTotpDisableModal)
  const isOpen = useUnit($isOpen)

  const [ code, setCode ] = useState('')
  const [ password, setPassword ] = useState('')

  const { pending, data } = useUnit(disableTotpQuery)
  const { isError, message } = useQueryError(disableTotpQuery)

  useEffect(() => {
    if (!data) return

    setPassword('')
    setCode('')
    disableTotpQuery.reset()
    close()
  }, [ data ])

  return (
    <Modal isOpen={isOpen} onClose={close} height={350} width={450}>
      <h3>Отключение 2FA</h3>

      <p className={s.desc}>Обратите внимание, безопасность аккаунта станет сильно меньше. Обратно включить 2FA можно в
        любой момент.</p>

      <Input
        autoComplete="current-password"
        type="password"
        name="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        spellCheck={false}
        placeholder="Пароль от аккаунта"
      />

      <InputCode
        tooltip="Введите код из приложения Google Auth"
        value={code}
        onChange={setCode}
        length={6}
      />

      <div className={s.action}>

        {isError ? <p className={s.error}>{message}</p> : null}

        <Button
          disabled={isError}
          loading={pending}
          onClick={() => disableTotpQuery.start({ password: password, code: code })}
        >
          Отключить
        </Button>
      </div>

    </Modal>
  )
}