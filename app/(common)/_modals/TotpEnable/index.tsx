'use client'

import { useUnit } from 'effector-react'
import { $isOpen, closeTotpEnableModal, enableTotpQuery, prepareTotpQuery } from './model'
import { Modal } from '@/app/_components/Modal'
import { Input } from '@/app/_components/Input'

import s from './TotpEnable.module.css'
import { Button } from '@/app/_components/Button'
import { FormEvent, useState } from 'react'
import { useQueryError } from '@/app/lib/hooks'

export const TotpEnable = () => {

  const { pending, data: createData } = useUnit(enableTotpQuery)
  const { isError, message } = useQueryError(enableTotpQuery)

  const isOpen = useUnit($isOpen)
  const close = useUnit(closeTotpEnableModal)

  const { data } = useUnit(prepareTotpQuery)

  const [ code, set_code ] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    enableTotpQuery.start({ secret: data.secret, code: code })
  }

  return (
    <Modal onOpenQuery={prepareTotpQuery} isOpen={isOpen} onClose={close} width={500}>

      {createData && (
        <div className={s.success}>
          <h3>Безопасность повышена</h3>
          <p>Отлично! Теперь ваш аккаунт защищён.</p>

          <p>Ваши резервные коды:</p>
          <div className={s.recoveryCodes}>
            {createData.codes.map((code: string) => <p key={code}>{code}</p>)}
          </div>
        </div>
      )}

      {!createData && (
        <>
          <h3>Подключение 2FA</h3>
          <div className={s.main}>
            <div
              style={{ backgroundImage: 'url(' + data?.qr_link + ')' }}
              className={s.image}
            />
            <div>
              <p><b>1.</b> Скачайте
                приложение <b>Google Authenticator</b> на <b>Android</b> или <b>IOS</b>.</p>
              <p><b>2.</b> Сканируйте <b>QR</b> код или введите код вручную</p>
              <p><b>3.</b> Введите код из приложения в поле ниже</p>
              <p>Ваш код: <b>{data?.secret}</b></p>
            </div>
          </div>
          <form onSubmit={onSubmit} className={s.form}>
            <Input
              focusOnMount={true}
              onChange={e => set_code(e.target.value)}
              value={code}
              autoComplete="off"
              error={message}
              placeholder="Код из приложения"
              disabled={pending}
              tooltip="Вы будете вводить код при каждом входе"
            />
            <Button
              disabled={isError}
              loading={pending}
              className={s.button}
              type="submit"
            >Включить</Button>
          </form>
        </>
      )}
    </Modal>
  )
}