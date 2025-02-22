import s from './AdminLeftMenu.module.css'
import { ActiveLink } from '@/app/_components/ActiveLink'
import { Avatar } from '@/app/_components/Avatar'
import { useUnit } from 'effector-react'
import { $commonAdmin } from '@/app/(admin)/admin/model'

export const AdminLeftMenu = () => {

  const { user, access, tips } = useUnit($commonAdmin)

  return (
    <div className={s.container}>
      <nav className={s.nav}>
        <h1>Управление</h1>

        <div className={s.account}>
          <Avatar className={s.avatar} size={45} username={user.username} />
          <div className={s.accountInfo}>
            <h3>{user.username}</h3>
            <p>{user.role.name}</p>
          </div>
        </div>

        <ActiveLink activeClassName={s.active} href="/admin" end>Основное</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/admin/mod-packs">Сборки проекта</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/admin/payments">Платежи</ActiveLink>
        <ActiveLink activeClassName={s.active} href="/admin/users">Пользователи</ActiveLink>

        <hr />

        <ActiveLink activeClassName={s.active} href="/admin/groups">Группы</ActiveLink>
        {access.can_complaints && <ActiveLink activeClassName={s.active} href="/admin/complaints">
          Жалобы
          {tips.complaints > 0 && <div className={s.tip}>{tips.complaints}</div>}
        </ActiveLink>}
        {access.can_actions && (
          <ActiveLink activeClassName={s.active} href="/admin/actions">История действий</ActiveLink>
        )}

        <hr />

        <ActiveLink href="/account">В личный кабинет</ActiveLink>
        <ActiveLink href="/">На главную</ActiveLink>
      </nav>
    </div>
  )
}