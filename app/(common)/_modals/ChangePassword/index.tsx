'use client'

import { useUnit } from 'effector-react'
import { closeChangePasswordModal, $isOpen, changePasswordQuery } from '@/app/(common)/_modals/ChangePassword/model'
import { Modal } from '@/app/_components/Modal'
import { FormEvent, useEffect, useState } from 'react'
import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/Input'

import s from './ChangePassword.module.css'
import { useQueryError } from '@/app/lib/hooks'

export const ChangePassword = () => {

  const close = useUnit(closeChangePasswordModal)
  const isOpen = useUnit($isOpen)

  const [ curPassword, setCurPassword ] = useState('')
  const [ newPassword, setNewPassword ] = useState('')
  const [ confirmPassword, setConfirmPassword ] = useState('')

  const { pending, data, start: change } = useUnit(changePasswordQuery)
  const { isError, message } = useQueryError(changePasswordQuery)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    change({
      oldPass: curPassword,
      newPass: newPassword,
      confirm: confirmPassword
    })
  }

  useEffect(() => {
    if (data?.type === 'success') close()
  }, [ data ])

  return (
    <Modal width={450} height={380} isOpen={isOpen} onClose={close}>
      <h3 className={s.title}>Изменение пароля</h3>

      <form onSubmit={onSubmit}>
        <Input
          autoComplete="current-password"
          spellCheck={false}
          disabled={pending}
          name="oldPassword"
          value={curPassword}
          onChange={e => setCurPassword(e.target.value)}
          placeholder="Старый пароль"
          type="password"
          tooltip="Старый пароль от аккаунта"
        />
        <Input
          spellCheck={false}
          disabled={pending}
          name="password"
          disablePasswordView={true}
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          placeholder="Новый пароль"
          type="password"
          tooltip="Минимум 8 символов, должен содержать буквы всех регистров и цифры"
        />
        <Input
          spellCheck={false}
          disabled={pending}
          name="confirm"
          disablePasswordView={true}
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          placeholder="Введите ещё раз"
          type="password"
          tooltip="Подтвердите новый пароль"
        />
        <div className={s.actions}>
          {isError ? <p className={s.error}>{message}</p> : null}
          <Button
            loading={pending}
            type="submit"
            disabled={!confirmPassword || !newPassword || !curPassword}
          >
            Подтвердить
          </Button>
        </div>
      </form>
    </Modal>
  )
}