'use client'

import { useUnit } from 'effector-react'
import { addLinkQuery, deleteLinkQuery, refPageQuery } from '@/app/(common)/account/referals/model'

import s from './page.module.css'
import { useConfirmModal, useLoad, useQueryError } from '@/app/lib/hooks'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Button } from '@/app/_components/Button'
import { Trash } from '@/app/assets'
import { useEffect } from 'react'
import { CopySpan } from '@/app/_components/CopySpan'

export default function ReferralsPage() {

  useLoad(refPageQuery)

  const { data } = useUnit(refPageQuery)
  const { pending } = useUnit(addLinkQuery)

  const { isError, message } = useQueryError(addLinkQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите удалить ссылку? <br /><br />Регистрации по ней больше не будут получать бонусы
    </p>,
    onAccept: deleteLinkQuery.start
  })

  useEffect(() => {
    return () => {
      addLinkQuery.reset()
      deleteLinkQuery.reset()
    }
  }, [])

  return (
    data && <AnimatedDiv>
      <h3>Реферальные ссылки</h3>
      <p className={s.desc}>Вы можете создавать реферальные ссылки. Делитесь ими и получайте бонусы от проекта.</p>

      <table className={s.table}>
        <thead>
        <tr>
          <th>Время создания</th>
          <th>Ссылка</th>
          <th>Регистраций</th>
          <th>Переходов</th>
          <th></th>
        </tr>
        </thead>

        {data.list.map((ref: any) => (
          <tr key={ref.id}>
            <td>{ref.create_time}</td>
            <td><CopySpan value={ref.link} /></td>
            <td>{ref.registers}</td>
            <td>{ref.transfers}</td>
            <td>
              <div className={s.delete} onClick={() => open(ref.id)}>
                <Trash />
              </div>
            </td>
          </tr>
        ))}
      </table>

      <div className={s.action}>
        <Button
          loading={pending}
          className={s.button}
          onClick={() => addLinkQuery.start()}
        >
          Добавить ссылку
        </Button>
        {isError && <p className={s.error}>{message}</p>}
      </div>

      <div>
        <h3 style={{ marginTop: '12px' }}>Что получу я?</h3>
        <p className={s.desc}>На ваш баланс будет начисляться 10% от суммы пополнения приглашённого игрока в течение
          месяца, а так же 20 монет за каждого игрока, который наиграет в сумме более 20 часов.</p>
        <h3 style={{ marginTop: '12px' }}>Что получит приглашённый игрок?</h3>
        <p className={s.desc}>Игрок получит месячную скидку на пополнение баланса в размере 5%</p>
      </div>
    </AnimatedDiv>
  )
}