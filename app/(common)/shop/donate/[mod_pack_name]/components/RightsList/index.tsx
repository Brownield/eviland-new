'use client'

import { Cart } from '@/app/assets'
import { decl } from '@/app/lib/string/decl'

import s from './RightsList.module.css'

export const RightsList = ({ list }: { list: any[] }) => {
  return list.map((right: any) => (<div
    onClick={() => null}
    className={s.right}
    key={right.id}
  >
    <div>
      <div className={s.icon}>
        <Cart />
      </div>
    </div>
    <div className={s.info}>
      <h3>{right.name}</h3>
      <div>{right.about}</div>
      <div className={s.tips}>
        <p>{decl('{} монета', '{} монеты', '{} монет', right.price)}</p>
        <hr />
        <p>{right.duration}</p>
      </div>
    </div>
  </div>))
}