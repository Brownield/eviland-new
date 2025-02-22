'use client'

import { Modal } from '@/app/_components/Modal'
import { useEffect, useState } from 'react'
import { $isOpen, closeTotpRecoveryModal, recoveryCodesTotpQuery } from '@/app/(common)/_modals/TotpRecovery/model'
import { useUnit } from 'effector-react'

import s from './TotpRecovery.module.css'
import { InputCode } from '@/app/_components/InputCode'
import { useQueryError } from '@/app/lib/hooks'
import { changePasswordQuery } from '@/app/(common)/_modals/ChangePassword/model'

export const TotpRecovery = () => {

  const close = useUnit(closeTotpRecoveryModal)
  const isOpen = useUnit($isOpen)

  const [ code, setCode ] = useState('')

  const { data, pending, start: recovery } = useUnit(recoveryCodesTotpQuery)
  const { message } = useQueryError(recoveryCodesTotpQuery)

  useEffect(() => {
    if (code && code.length === 6) recovery(code)
  }, [ code ])

  useEffect(() => setCode(''), [ isOpen ])

  return (
    <Modal width={450} height={200} isOpen={isOpen} onClose={close}>
      <h3 className={s.title}>Резервные коды</h3>
      <p className={s.desc}>У вас есть резервные коды, они одноразовые и вы можете их использовать вместо обычных при
        восстановлении аккаунта или входе.</p>

      {!data ? (
        <InputCode
          error={message}
          loading={pending}
          tooltip="Введите код из приложения Google Auth"
          value={code}
          onChange={setCode}
          length={6}
        />
      ) : (
        <div className={s.codesWrapper}>
          {data?.codes.map((code: string) => <p className={s.code} key={code}>{code}</p>)}
        </div>
      )}
    </Modal>
  )
}