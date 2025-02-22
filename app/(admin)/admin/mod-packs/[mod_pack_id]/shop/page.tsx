'use client'

import { useEffect, useState } from 'react'

import s from './page.module.css'
import { Input } from '@/app/_components/Input'
import { Tip } from '@/app/_components/Tip'
import { API_URL } from '@/app/lib/config'
import { useDebounce, useSucceed } from '@/app/lib/hooks'
import { Pagination } from '@/app/_components/Pagination'
import { useUnit } from 'effector-react'
import { searchItemsCreatedQuery, searchItemsQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/shop/model'
import { clsx } from 'clsx'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { deleteShopItemQuery, editShopItemQuery, openShopItemModal } from '@/app/(admin)/_modals/ShopItem/model'

export default function ShopPage({ params }: { params: { mod_pack_id: number } }) {

  const { start: searchFree, data: dataFree, pending: pendingFree } = useUnit(searchItemsQuery)
  const { start: searchCreated, data: dataCreated, pending: pendingCreated } = useUnit(searchItemsCreatedQuery)

  const [ search, setSearch ] = useState('')
  const [ searchAdded, setSearchAdded ] = useState('')
  const [ valueFree ] = useDebounce<any>(search, 1100)
  const [ valueCreated ] = useDebounce<any>(searchAdded, 1100)

  const [ pageAdded, setPageAdded ] = useState(1)
  const [ page, setPage ] = useState(1)

  const are_edit = useSucceed(editShopItemQuery)
  const are_deleted = useSucceed(deleteShopItemQuery)
  const openEdit = useUnit(openShopItemModal)

  useEffect(() => {
    searchFree({ mod_pack_id: params.mod_pack_id, search_string: valueFree, page: page })
  }, [ params, valueFree, page, are_edit, are_deleted ])

  useEffect(() => {
    searchCreated({ mod_pack_id: params.mod_pack_id, search_string: valueCreated, page: pageAdded })
  }, [ params, valueCreated, pageAdded, are_edit, are_deleted ])

  return (
    <div className={s.wrapper}>
      {dataFree && <AnimatedDiv className={s.notAdded}>

        <h3 className={s.subTitle}>Не добавленные на {dataFree.mod_pack_name} ({dataFree.count})</h3>

        <Input
          focusOnMount={true}
          classNameOverlay={s.searchInput}
          disabled={pendingFree}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск по названию предмета или мода"
        />

        {dataFree && <AnimatedDiv className={s.container}>
          {dataFree.result_set.map((item: any) => (
            <Tip
              key={item.item_id} tooltipClassName={s.tooltip} content={(
              <div className={s.tooltipWrapper}>
                <div
                  className={clsx(s.icon, s.large)}
                  style={{ backgroundImage: 'url(' + API_URL + 'shop.image?id=' + item.item_id + '&fromItem=true)' }}
                />
                <div>
                  <h3 title={item.name}>{item.name}</h3>
                  <p>Из {item.mod_name} #{item.mod_id}</p>
                  <p>ID #{item.item_id}</p>
                </div>
              </div>
            )} config={{ placement: 'top', delayHide: 0, interactive: false }}
            >
              {ref => (
                <div
                  ref={ref}
                  onClick={() => openEdit({
                    mod_pack_id: params.mod_pack_id,
                    item_id: item.item_id
                  })}
                  className={s.notAddedCard}
                >
                  <div
                    className={s.icon}
                    style={{ backgroundImage: 'url(' + API_URL + 'shop.image?id=' + item.item_id + '&fromItem=true)' }}
                  />
                  <p className={s.name}>{item.name}</p>
                </div>
              )}
            </Tip>
          ))}
        </AnimatedDiv>}

        {dataFree && <Pagination
          className={s.pagination}
          page={page}
          countPages={dataFree.pages_count}
          action={setPage}
        />}

      </AnimatedDiv>}

      <hr className={s.hr} />

      {dataCreated && <AnimatedDiv className={s.added}>
        <h3 className={s.subTitle}>Добавленные предметы ({dataCreated.count})</h3>

        <Input
          classNameOverlay={s.searchInput}
          disabled={pendingCreated}
          value={searchAdded}
          onChange={e => setSearchAdded(e.target.value)}
          placeholder="Поиск по названию предмета или мода"
        />

        {dataCreated && <AnimatedDiv className={s.container}>
          {dataCreated.result_set.map((item: any) => (
            <Tip
              key={item.item_associative_id} tooltipClassName={s.tooltip} content={(
              <div className={s.tooltipWrapper}>
                <div
                  className={clsx(s.icon, s.large)}
                  style={{ backgroundImage: 'url(' + API_URL + 'shop.image?id=' + item.item_id + '&fromItem=true)' }}
                />
                <div>
                  <h3 title={item.name}>{item.name}</h3>
                  <p>Из {item.mod_name} #{item.mod_id}</p>
                  {item.price[1] && <p>Цена в монетах: {item.price[1]}</p>}
                  {item.price[2] && <p>Цена в сианах: {item.price[2]}</p>}
                  {item.price[3] && <p>Цена в голосах: {item.price[3]}</p>}
                </div>
              </div>
            )} config={{ placement: 'top', delayHide: 0, interactive: false }}
            >
              {ref => (
                <div
                  ref={ref}
                  onClick={() => openEdit({
                    mod_pack_id: params.mod_pack_id,
                    associative_id: item.item_associative_id
                  })}
                  className={s.notAddedCard}
                >
                  <div
                    className={s.icon}
                    style={{ backgroundImage: 'url(' + API_URL + 'shop.image?id=' + item.item_associative_id + ')' }}
                  />
                  <div className={s.infoWrapper}>
                    <p className={s.name} title={item.name}>{item.name}</p>
                    {item.price[1] && <span>{item.price[1]} м</span>}
                    {item.price[2] && <span>, {item.price[2]} г</span>}
                    {item.price[3] && <span>, {item.price[3]} с</span>}
                  </div>
                </div>
              )}
            </Tip>
          ))}
        </AnimatedDiv>}

        {dataCreated && <Pagination
          className={s.pagination}
          page={pageAdded}
          countPages={dataCreated.pages_count}
          action={setPageAdded}
        />}

      </AnimatedDiv>}
    </div>
  )
}