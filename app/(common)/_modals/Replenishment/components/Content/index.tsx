'use client'

import s from './Content.module.css'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { useEffect, useState } from 'react'
import { useClient, useCookie, useDebounce, useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { prepareQuery, sumQuery, waitQuery } from '@/app/(common)/_modals/Replenishment/model'
import { Ruble } from '@/app/assets'
import { Avatar } from '@/app/_components/Avatar'
import { API_URL } from '@/app/lib/config'
import { CheckBox } from '@/app/_components/CheckBox'
import { SaleCard } from '@/app/(common)/_modals/Replenishment/components/SaleCard'
import { MethodCard } from '@/app/(common)/_modals/Replenishment/components/MethodCard'
import { openSubWindow } from '@/app/lib/misc/openSubWindow'

export const Content = () => {

  const selectedSale = useCookie('SelectedPrimarySale')

  const { data: preloadState } = useUnit(prepareQuery)
  const { data, pending } = useUnit(sumQuery)
  const { isError, message } = useQueryError(sumQuery)

  const [ sumValue, setSum ] = useState(250)
  const [ primary, setPrimary ] = useState(selectedSale)
  const [ method, setMethod ] = useState(preloadState?.methods?.[0]?.id ?? null)
  const [ is_gift, set_is_gift ] = useState(false)
  const [ _gift_username, set_gift_username ] = useState('')
  const [ gift_username ] = useDebounce<any>(_gift_username, 700)

  const [ value, isWait ] = useDebounce<any>(sumValue, 500)

  const handleOpenWindow = () => {

    let request = API_URL + 'pay.prepare?sum=' + data.sum +
      '&method_id=' + data.method_id

    if (is_gift && data.recipient_username) {
      request += '&recipient_username=' + data.recipient_username
    }

    openSubWindow(request)
    waitQuery.start()
  }

  const isClient = useClient()

  useEffect(() => {
    if (isClient && value && method) sumQuery.start({
      sum: value,
      sale: primary,
      method_id: method,
      are_gift: is_gift,
      gift_username: gift_username
    })

    return sumQuery.reset
  }, [ isClient, value, primary, method, is_gift, gift_username ])

  const buttonName = () => {
    if (isError) return message
    if (!method) return 'Выберите метод'
    if (data?.fee_sum) return 'Оплатить ' + data.fee_sum.toLocaleString() + ' руб'

    return 'Введите сумму'
  }

  return (
    preloadState && <div className={s.wrapper}>
      <div>
        <h3>Пополнение баланса</h3>
        <p className={s.desc}>Введите количество монет и выберите платёжную систему. После оплаты монеты сразу
          будут начислены на ваш аккаунт.</p>
        <form onSubmit={e => e.preventDefault()} className={s.formWrapper}>

          <div className={s.methods}>
            {preloadState?.methods?.map((st: any) => (
              <MethodCard key={st.id} st={st} method={method} setMethod={setMethod} />
            ))}
          </div>

          <Input
            disabled={pending}
            tooltip="Количество монет"
            type="number"
            placeholder="Обязательное поле"
            onChange={e => {
              setSum(Number(e.target.value) < 300000 ? Number(e.target.value) : 300000)
            }}
            value={sumValue}
            subContent={<div className={s.icon}><Ruble /></div>}
          />

          {is_gift ? (
            <Input
              focusOnMount={true}
              disabled={pending}
              tooltip="Кому хотите подарить монеты"
              type="text"
              placeholder="Ник игрока"
              onChange={e => {
                set_gift_username(e.target.value)
              }}
              spellCheck={false}
              value={_gift_username}
              subContent={!isError && <Avatar className={s.avatar} size={25} username={gift_username} />}
            />
          ) : null}

          <div className={s.buttons}>
            <Button
              loading={pending || isWait}
              className={s.pay}
              disabled={!value || !method || isError}
              onClick={handleOpenWindow}
            >{buttonName()}</Button>

            <CheckBox
              name="asGift"
              className={s.checkBox}
              onChange={() => set_is_gift(v => !v)}
              disablePadding
              value={is_gift}
              placeholder="Не себе"
            />
          </div>
        </form>
      </div>
      <div>
        <h3>Персональные скидки</h3>
        <p className={s.desc}>Тут список ваших персональных скидок (если есть). Вы можете выбрать 1 скидку для
          применения</p>
        <div>
          {!pending && is_gift && <p>Скидки не применяются при покупке монет другому игроку.</p>}
          {preloadState?.sales?.map((sale: any) => (
            <SaleCard st={sale} setSale={id => setPrimary(String(id))} key={sale.id} />
          ))}
          {preloadState?.sales?.lenght < 1 && <p>Для вашего аккаунта скидок пока нет</p>}
        </div>
      </div>
    </div>
  )
}