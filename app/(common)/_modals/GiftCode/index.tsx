'use client'

import { Modal } from '@/app/_components/Modal'
import { useUnit } from 'effector-react'
import { $isOpen, closeGiftCodeModal, giftCodeQuery } from '@/app/(common)/_modals/GiftCode/model'
import { Button } from '@/app/_components/Button'

import s from './GiftCode.module.css'
import { Input } from '@/app/_components/Input'
import { FormEvent, useState } from 'react'
import { useQueryError } from '@/app/lib/hooks'

export const GiftCode = () => {

  const close = useUnit(closeGiftCodeModal)
  const isOpen = useUnit($isOpen)

  const { data, pending, start: checkCode } = useUnit(giftCodeQuery)
  const { message, isError } = useQueryError(giftCodeQuery)

  const [ code, setCode ] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    checkCode(code)
  }

  return (
    <Modal isOpen={isOpen} onClose={close} width={420} height={250}>
      {!data ? (
        <form onSubmit={onSubmit}>
          <h3>Ввод подарочных кодов</h3>
          <p className={s.desc}>В кодах могут содержаться монеты, серверная валюта и другие призы</p>
          <Input
            value={code}
            onChange={e => {
              setCode(e.target.value)
              giftCodeQuery.reset()
            }}
            tooltip="Можно получить в разных событиях"
            placeholder="Введите код"
            error={message}
            disabled={pending}
          />
          <div className={s.actions}>
            <Button disabled={isError} loading={pending} type="submit" className={s.button}>
              Применить
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p className={s.success}>{data.message}</p>
        </>
      )}
    </Modal>
  )
}