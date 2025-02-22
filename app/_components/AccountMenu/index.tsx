import { Account, Admin, Crown, Logout, Profile, Settings, ShopBag, Support } from '../../assets'
import { useEffect, useState } from 'react'

import s from './AccountMenu.module.css'
import { clsx } from 'clsx'
import { API_URL } from '@/app/lib/config'
import Link from 'next/link'
import { decl } from '@/app/lib/string/decl'
import { useRouter } from 'next/navigation'
import { useUnit } from 'effector-react'
import { $common, logout } from '@/app/model'
import { openReplenishmentModal } from '@/app/(common)/_modals/Replenishment/model'

export const AccountMenu = () => {

  const router = useRouter()
  const { session } = useUnit($common)

  const [ active, setActive ] = useState(false)
  const [ addClasses, setAddClasses ] = useState('')

  let timeout: NodeJS.Timeout

  const closeTooltip = () => {
    timeout = setTimeout(() => {
      setActive(false)
      setAddClasses('')
    }, 100)
  }

  const openTooltip = () => {
    clearTimeout(timeout)
    setActive(true)
  }

  useEffect(() => {
    if (active) {
      setTimeout(() => {
        setAddClasses(s.enterToAnimation)
      }, 5)
    }
  }, [ active ])

  const logoutAction = useUnit(logout)
  const openReplenishment = useUnit(openReplenishmentModal)

  return (
    <div className={s.wrapperAccount}>

      <div className={clsx(s.wrapperUsername, active && s.activeUserNameBlock)}>
        <h3 className={s.username}>{session.username}</h3>
        <p
          className={s.role}
          onClick={() => session.access.can_open_panel ? router.push('/admin') : null}
        >
          {session.role.display_name}
        </p>
      </div>

      <Link href="/account">
        <img
          onMouseEnter={openTooltip}
          onMouseLeave={closeTooltip}
          className={s.avatar}
          alt={session.username + 'Icon'}
          src={API_URL + 'user.skin?for=' + session.username}
        />
      </Link>

      <div
        onMouseEnter={openTooltip}
        onMouseLeave={closeTooltip}
        className={clsx(s.accountMenu, active && s.enterAnimation, active && addClasses)}
        style={{ display: (active ? 'block' : 'none') }}
      >
        <div className={s.contentAccountMenu}>
          <header className={s.headerTooltipMenu}>
            <h4>{session.username}</h4>
            <p>{decl('{} монета', '{} монеты', '{} монет', session.coins)}</p>
          </header>
          <Link className={s.linkMenu} href="/account"><Account /> Личный кабинет</Link>
          <div onClick={openReplenishment} className={s.linkMenu}><Crown /> Пополнить баланс</div>
          <Link className={s.linkMenu} href="/shop"><ShopBag /> Магазин</Link>
          <Link className={s.linkMenu} href={'/profile/' + session.username}><Profile /> Мой профиль</Link>
          <Link className={s.linkMenu} href="/account/settings"><Settings /> Настройки</Link>
          <div className={s.hr}>
            <hr />
          </div>
          {session.access.can_open_panel ?
            <Link className={s.linkMenu} href="/admin"><Admin /> Панель управления</Link> : null}
          <Link className={s.linkMenu} href="/contacts"><Support /> Помощь</Link>
          <div onClick={logoutAction} className={clsx(s.linkMenu, s.logoutLink)}><Logout /> Выход</div>
        </div>
      </div>
    </div>
  )
}