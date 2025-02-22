'use client'

import { useUnit } from 'effector-react'
import { $commonAdmin } from '@/app/(admin)/admin/model'
import { useConfirmModal } from '@/app/lib/hooks'
import { Tip } from '@/app/_components/Tip'
import { CloseEye, Info, Trash } from '@/app/assets'
import { Button } from '@/app/_components/Button'

import s from './page.module.css'
import { useEffect } from 'react'
import { deleteRoleQuery, getRolesUserQuery } from '@/app/(admin)/admin/user/[username]/roles/model'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { openAddRoleModal } from '@/app/(admin)/_modals/AddRoleModal/model'

export default function RolePage({ params }: { params: { username: string } }) {

  const { access } = useUnit($commonAdmin)
  const { start: deleteRole, pending } = useUnit(deleteRoleQuery)

  const open = useConfirmModal({
    content: <p>Вы уверены, что хотите забрать у пользователя привилегию?<br /><br />Привилегия снимется со всех
      синхронизированных мест, а пользователь лишится прав.</p>,
    onAccept: id => deleteRole(id)
  })

  const { start: get, data } = useUnit(getRolesUserQuery)

  useEffect(() => {
    get(params.username)
  }, [ params ])

  const openAddRole = useUnit(openAddRoleModal)

  return (
    data && <AnimatedDiv className={s.container}>
      <div>
        <h3>Список ролей {data.username}</h3>

        {data.role_list.map((role: any) => (
          <div key={role.role_id} className={s.role}>
            <div className={s.line} style={{ backgroundColor: role.group.color }} />
            <div className={s.info}>
              <h3>
                {role.group.name}

                {role.space_type === 2 ? (
                  ' на ' + role.space_info.name
                ) : role.space_type === 3 ? (
                  ' на ' + role.space_info.mod_pack.name + ' ' + role.space_info.postfix
                ) : null}
              </h3>
              <p>
                {'Выдана ' + (role.group.id === 0 ? 'при регистрации' : role.add_time)}
                <Tip
                  content={
                    <div>
                      <p>{role.sync_bits & 1 ? 'Отображается на сайте' : 'Скрыто на сайте'}</p>
                      {role.sync_bits & 2 ? <p>Выдаётся в игре</p> : null}
                      {role.sync_bits & 4 ? <p>Выдаётся в Discord</p> : null}
                    </div>
                  }
                  config={{ placement: 'top', interactive: false }}
                >
                  {ref => <div className={s.icon} ref={ref}><Info /></div>}
                </Tip>
              </p>
              <p>{role.del_time ? 'Будет снята ' + role.del_time : 'Вечная привилегия'}</p>
            </div>
            <div className={s.wrapperDelete}>

              {!(role.sync_bits & 1) ? (
                <Tip
                  content="Эта привилегия скрыта на сайте, она не будет отображаться в профилях."
                  config={{ placement: 'top' }}
                >
                  {ref => <div ref={ref} className={clsx(s.action, s.hidden)}>
                    <CloseEye />
                  </div>}
                </Tip>
              ) : null}

              {role.can_delete ? <div onClick={() => !pending && open(role.role_id)} className={s.action}>
                <Trash />
              </div> : null}
            </div>
          </div>
        ))}

        {access.can_edit_roles ? <Button
          disabled={pending}
          className={s.newRole}
          onClick={() => openAddRole(data.user_id)}
        >
          Добавить роль
        </Button> : null}
      </div>
      <div className={s.about}>
        <h3>Описание</h3>

        <p>Система разделяет игровые пространства на сборки и серверы, у 1 сборки может быть несколько серверов,
          поэтому система групп копирует это поведение. Вы можете либо выдать привилегию на всю сборку, тогда права
          будут на всех серверах сборки (даже если будут добавлены новые), либо выдать привилегию на конкретный
          сервер,
          либо выдать привилегию на весь проект, тогда она будет везде.</p>

        <p>Чтобы выдать привилегию на несколько серверов 1 сборки (не на все), нужно создавать несколько записей
          (выдавать на каждый сервер отдельно).</p>

        <p>Флаги синхронизации показывают, где будет выдана привилегия. Так, например, можно выдать привилегию в игре,
          при этом скрыть её на сайте и в дискорде. Либо наоборот, не выдавать привилегию в игре а выдать только в
          дискорде. Если флаги синхронизированы с группой, то привилегия будет выдана везде, где позволяет настройка
          группы.</p>
      </div>
    </AnimatedDiv>
  )
}