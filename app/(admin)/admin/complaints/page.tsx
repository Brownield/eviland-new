'use client'

import { useUnit } from 'effector-react'
import { complaintsAcceptQuery, complaintsDeclineQuery, complaintsQuery } from '@/app/(admin)/admin/complaints/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Select } from '@/app/_components/Select'
import { useEffect, useState } from 'react'
import { $commonAdmin } from '@/app/(admin)/admin/model'

import s from './page.module.css'
import { CheckMark, Close, File } from '@/app/assets'
import { Avatar } from '@/app/_components/Avatar'
import { clsx } from 'clsx'
import { useConfirmModal, useLoad } from '@/app/lib/hooks'

export default function ComplaintsPage() {

  const [ mod_pack_id, set_mod_pack_id ] = useState(0)
  useLoad(complaintsQuery, mod_pack_id)

  const { mod_packs } = useUnit($commonAdmin)

  const { start: get, data } = useUnit(complaintsQuery)
  const { start: accept, data: dataAccept } = useUnit(complaintsAcceptQuery)
  const { start: decline, data: dataDecline } = useUnit(complaintsDeclineQuery)

  useEffect(() => {
    if (dataAccept?.type === 'success' || dataDecline?.type === 'success') {
      get(mod_pack_id)
      complaintsAcceptQuery.reset()
      complaintsDeclineQuery.reset()
    }
  }, [ get, mod_pack_id, dataAccept, dataDecline ])

  const openAccept = useConfirmModal({
    content: <p>Вы уверены, что хотите подтвердить жалобу? Совершая это действие, вы подтверждаете, что к нарушителю
      были применены санкции в соответствии с правилами.</p>,
    onAccept: accept
  })

  const openDecline = useConfirmModal({
    content: <p>Вы уверены, что хотите отклонить жалобу? Это действие означает, что вина нарушителя была не доказана. Вы
      можете применить санкции к игроку, который отправил жалобу.</p>,
    onAccept: decline
  })

  return (
    <AnimatedDiv>
      <h3>Активные жалобы на игроков</h3>

      <div className={s.filters}>
        <Select
          options={[
            { value: 0, name: 'Весь проект' },
            ...mod_packs.filter((mp: any) => mp.env_status <= 2).map((s: any) => ({
              name: s.name,
              value: s.id
            }))
          ]}
          value={mod_pack_id}
          onChange={set_mod_pack_id}
          tooltip="Фильтр по сборке"
        />
      </div>

      {data && <AnimatedDiv className={s.container}>
        {data.list.map((complaint: any) => (
          <div className={s.card} key={complaint.id}>
            <h3 className={s.title}>От
              <Avatar
                className={s.avatar} username={complaint.sender.username} size={23}
              />{complaint.sender.username} на
              <Avatar
                className={s.avatar} username={complaint.suspect.username} size={23}
              />{complaint.suspect.username}
            </h3>
            <p className={s.details}>Подробности: {complaint.details}</p>
            <p>Сервер: {complaint.server.mod_pack.name} {complaint.server.postfix}</p>

            <div className={s.attachments}>
              {complaint.attachments.map((attachment: string) => (
                <a className={s.attachment} target="_Blank" href={attachment} key={attachment}>
                  <File />
                </a>
              ))}
              {complaint.attachments.length > 0 && <hr />}
              <div onClick={() => openAccept(complaint.id)} className={clsx(s.attachment, s.accept)}>
                <CheckMark />
              </div>
              <div onClick={() => openDecline(complaint.id)} className={clsx(s.attachment, s.decline)}>
                <Close />
              </div>
            </div>
          </div>
        ))}

        {data.list.length < 1 && <p>Пока что жалоб нет.</p>}
      </AnimatedDiv>}
    </AnimatedDiv>
  )
}