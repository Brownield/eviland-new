'use client'

import s from './page.module.css'
import { PageWrapper } from '@/app/_components/PageWrapper'
import { Input } from '@/app/_components/Input'
import { Select } from '@/app/_components/Select'
import { API_URL } from '@/app/lib/config'
import { decl } from '@/app/lib/string/decl'
import { useEffect, useState } from 'react'
import { useDebounce } from '@/app/lib/hooks'
import { Close } from '@/app/assets'
import { Pagination } from '@/app/_components/Pagination'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { getItemsQuery } from '@/app/(common)/shop/[mod_pack_name]/model'
import { ListItems } from '@/app/(common)/shop/[mod_pack_name]/components/ListItems'
import { openShopKitModal } from '@/app/(common)/_modals/ShopKit/model'
import { openShopItemModal } from '@/app/(common)/_modals/ShopItem/model'

export default function ShopPage({ params }: { params: { mod_pack_name: string } }) {

  const openKitModal = useUnit(openShopKitModal)
  const openItemModal = useUnit(openShopItemModal)

  const { pending, data, start: searchAction } = useUnit(getItemsQuery)

  const [ search, setSearch ] = useState('')
  const [ page, setPage ] = useState(1)
  const [ mod, setMod ] = useState('')
  const [ vCurrency, setVCurrency ] = useState(data?.currency)
  const [ value ] = useDebounce<any>(search, 1000)

  useEffect(() => {
    searchAction({
      mod_pack_name: params.mod_pack_name,
      mod: mod,
      page: page,
      currency: vCurrency,
      string: value
    })
  }, [ searchAction, params, mod, value, page, vCurrency ])

  return (
    data && <PageWrapper className={s.overlay}>
      <div className={s.wrapperItems}>
        <h2 className={s.title}>Предметы и блоки на {params.mod_pack_name}</h2>

        <div className={s.line}>
          <div className={s.search}>
            <Input
              focusOnMount={true}
              disabled={pending}
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                if (page !== 1) setPage(1)
              }}
              placeholder="Поиск по названию предмета или мода"
            />
          </div>
          {mod ? (
            <div className={s.mod}>
              <div onClick={() => setMod('')} className={s.icon}>
                <Close />
              </div>
              <p>{mod}</p>
            </div>
          ) : data.mods.length > 0 ? (
            <Select
              disabled={pending}
              className={s.select}
              options={data.mods.map((mod: any) => ({ name: mod.name, value: mod.name }))}
              onChange={val => {
                setPage(1)
                setMod(val)
              }}
              placeholder="Выбрать мод"
            />
          ) : null}

          <Select
            disabled={pending}
            className={s.select}
            value={vCurrency}
            options={[
              { name: 'Все валюты', value: -1 },
              { name: 'Можно за монеты', value: 1 },
              { name: 'Можно за сианы', value: 2 },
              { name: 'Можно за голоса', value: 3 }
            ]}
            onChange={val => {
              setPage(1)
              setVCurrency(val)
            }}
            placeholder="Способ покупки"
          />
        </div>

        <ListItems
          mod_pack_id={data.mod_pack_id}
          list={data.items}
          loading={pending}
          openItem={openItemModal}
          currency={vCurrency}
        />

        {data.items.length < 1 && (
          <div className={s.nullSearch}>
            <h3>К сожалению, ничего нет</h3>
            <p>Мы не нашли предметы по вашему запросу, проверьте параметры поиска</p>
          </div>
        )}

        {!pending && <Pagination
          page={page}
          countPages={data.pages}
          action={setPage}
        />}

      </div>
      <div className={s.wrapperSets}>
        <h2 className={s.title}>Наборы</h2>
        {data.sets.map((set: any) => (
          <div key={set.id} className={s.set}>
            <h3>{set.name}</h3>
            <div className={s.items}>
              {set.items.map((item: any) => (
                <div key={item.id} title={item.title + ' x' + item.amount} className={s.item}>
                  <img
                    alt={item.title}
                    src={API_URL + 'shop.image?id=' + item.id + '&fromSet=true'}
                  />
                </div>
              ))}
            </div>
            <div className={s.buttonWrapper}>

              <p>{decl('{} монета', '{} монеты', '{} монет', set.price_coins)}</p>

              <Button
                onClick={() => openKitModal({ kit_id: set.id, mod_pack_id: data.mod_pack_id })}
                className={s.see}
              >
                Смотреть
              </Button>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  )
}