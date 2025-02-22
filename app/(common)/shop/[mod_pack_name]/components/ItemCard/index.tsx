import s from './ItemCard.module.css'

import { API_URL } from '@/app/lib/config'
import { clsx } from 'clsx'
import { payMethodText } from '@/app/lib/string/payMethodText'
import { StateShopItemModal } from '@/app/(common)/_modals/ShopItem/model'

export interface IItem {
  id: number
  name: string
  price: Record<number, number>
}

interface ItemCardProps {
  item: IItem,
  currency: number,
  loading: boolean,
  mod_pack_id: number,
  openItem: (payload: StateShopItemModal) => void
}

export const ItemCard = ({ item, currency, loading, openItem, mod_pack_id }: ItemCardProps) => {

  return (
    <div
      className={clsx(s.card, loading && s.disabled)}
      onClick={() => openItem({ mod_pack_id: mod_pack_id, item_id: item.id })}
    >
      <h3 title={item.name}>{item.name}</h3>
      <div
        style={{ backgroundImage: 'url(' + API_URL + 'shop.image?id=' + item.id + ')' }}
        className={s.image}
      />
      <div className={s.prices}>

        {currency > 0 && item.price[currency] ? (
          <>
            <div
              className={clsx(s.price, Object.values(item.price).filter(s => s !== null).length > 1 && s.sian)}
            >
              <h4>{item.price[currency]}</h4>
              <p>{payMethodText(item.price[currency], currency)}</p>
            </div>
            {item.price[1] && currency !== 1 ? (
              <div className={s.price}>
                <h4>{item.price[1]}</h4>
                <p>{payMethodText(item.price[1], 1)}</p>
              </div>
            ) : (item.price[2] && currency !== 2 ? (
              <div className={s.price}>
                <h4>{item.price[2]}</h4>
                <p>{payMethodText(item.price[2], 2)}</p>
              </div>
            ) : (item.price[3] && currency !== 3 ? (
              <div className={s.price}>
                <h4>{item.price[3]}</h4>
                <p>{payMethodText(item.price[3], 3)}</p>
              </div>
            ) : null))}
          </>
        ) : (
          <>
            {item.price[1] ? <div className={s.price}>
              <h4>{item.price[1]}</h4>
              <p>{payMethodText(item.price[1], 1)}</p>
            </div> : null}
            {item.price[2] ? <div className={clsx(s.price, s.sian)}>
              <h4>{item.price[2]}</h4>
              <p>{payMethodText(item.price[2], 2)}</p>
            </div> : item.price[3] ? (
              <div className={clsx(s.price, s.sian)}>
                <h4>{item.price[3]}</h4>
                <p>{payMethodText(item.price[3], 3)}</p>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}