'use client'

import { useConfirmModal, useLoad, useQueryError } from '@/app/lib/hooks'
import { Button } from '@/app/_components/Button'
import { useState } from 'react'
import { Input } from '@/app/_components/Input'
import { useUnit } from 'effector-react'
import { changeAdminVariablesQuery, getAdminVariablesQuery } from './model'

import s from './page.module.css'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function VariablesPage() {

  useLoad(getAdminVariablesQuery)

  const [ changed, onChange ] = useState<Record<string, any>>({})

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите продолжить? Вы изменили системные переменные, которые прямо могут влиять на
      работоспособность всех систем.</p>,
    onAccept: () => changeAdminVariablesQuery.start(changed)
  })

  const { data } = useUnit(getAdminVariablesQuery)
  const { pending } = useUnit(changeAdminVariablesQuery)
  const { message, isError } = useQueryError(getAdminVariablesQuery)

  return (
    data && <AnimatedDiv>
      <form onSubmit={e => e.preventDefault()}>
        <h3>Переменные проекта</h3>

        <p className={s.desc}>Не изменяйте, если не знаете что делаете. Изменение этих параметров прямо влияет на
          работоспособность модулей. Обратите внимание, изменение системных переменных возможно только через эту
          страницу.
          Другие способы повлекут ошибки и не будут работать.</p>

        <div className={s.container}>
          {data.list.map((setting: any) => (
            <div key={setting.id}>
              <Input
                onChange={e => onChange({
                  ...changed,
                  [setting.id]: e.target.value !== setting.value ? e.target.value : undefined
                })}
                disabled={pending}
                value={changed[setting.id] ?? setting.value}
                disablePadding
                placeholder={setting.name}
                tooltip={setting.desc}
              />
            </div>
          ))}
        </div>

        <div className={s.actions}>
          <Button
            loading={pending}
            onClick={open}
            disabled={JSON.stringify(changed) === '{}'}
          >
            Сохранить
          </Button>
          {isError ? <p className={s.error}>{message}</p> : null}
        </div>
      </form>
    </AnimatedDiv>
  )
}