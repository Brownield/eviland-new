'use client'

import { useDebounce, useQueryError } from '@/app/lib/hooks'
import { useEffect, useState } from 'react'

import s from './page.module.css'
import { Input } from '@/app/_components/Input'
import { Button } from '@/app/_components/Button'
import { Preloader } from '@/app/_components/Preloader'
import { ModCard } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/mods/components/ModCard'
import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import { addModQuery, getAdminModsQuery, searchModsQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/mods/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { openCreateModModal } from '@/app/(admin)/_modals/CreateMod/model'

export default function ModPage({ params }: { params: { mod_pack_id: number } }) {

  const openCreate = useUnit(openCreateModModal)

  const { start: get, data } = useUnit(getAdminModsQuery)
  const { data: dataSearch, pending } = useUnit(searchModsQuery)
  const { message } = useQueryError(searchModsQuery)

  const { start: add, data: dataAdd, pending: pendingAdd } = useUnit(addModQuery)

  useEffect(() => {
    get(params.mod_pack_id)
  }, [ get, params ])

  const [ search, setSearch ] = useState('')
  const [ selected, setSelected ] = useState<number | false>(false)

  useEffect(() => {
    if (dataAdd) {
      addModQuery.reset()
      searchModsQuery.reset()
      setSearch('')
      setSelected(false)
    }
  }, [ dataAdd ])

  const alphabet = [ 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ]

  const [ value ] = useDebounce<any>(search, 500)

  useEffect(() => {
    if (value) {
      setSelected(false)
      searchModsQuery.start({ mod_pack_id: params.mod_pack_id, search_string: value })
    }
  }, [ value, params ])

  return (
    <AnimatedDiv className={s.overlay}>
      <div className={s.addMod}>
        <h3>Добавление нового мода</h3>

        <p className={s.desc}>Введите название и выберите мод для добавления из предложенного списка. Если мода нет, его
          можно создать.</p>

        <Input
          tooltip="Например, Industrial Craft"
          type="text"
          focusOnMount={true}
          placeholder="Начните вводить название мода"
          onChange={e => {
            setSearch(e.target.value)
            searchModsQuery.reset()
          }}
          value={search}
          error={message}
        />

        {!pending ? dataSearch && <div>

          {dataSearch.mods?.length > 0 && <h3 className={s.searchTitle}>Выберите мод из списка:</h3>}

          {dataSearch.mods?.map((mod: any) => (
            <div
              onClick={() => setSelected(selected === mod.id ? false : mod.id)}
              className={clsx(s.searchModBlock, selected === mod.id && s.selected, mod.is_have_assoc && s.disabled)}
              key={mod.id}
            >
              <h4>{mod.name} {mod.is_have_assoc && '(Добавлен)'}</h4>
              {mod.parent && <p className={s.searchModDesc}>Основной: {mod.parent.name}</p>}
            </div>
          ))}

          <p className={s.createNewMod}>Не нашли нужный мод? <span
            onClick={() => openCreate({
              mod_pack_id: params.mod_pack_id,
              mod_pack_name: dataSearch.name
            })}
          >
              Создайте его</span>
          </p>

          {selected ? (
            <Button
              loading={pendingAdd}
              onClick={() => add({ mod_pack_id: params.mod_pack_id, mod_id: selected })}
            >
              Добавить выбранный
            </Button>
          ) : null}

        </div> : <Preloader />}
      </div>
      {data && <AnimatedDiv>
        <h3>Список добавленных модов {data.name}</h3>

        <div className={s.modsContainer}>
          {alphabet.map(char => {
            let array = data.mods.filter((mod: any) => mod.name.toUpperCase().startsWith(char))
            return (
              array.length > 0 && <div key={char} className={s.charredBlock}>
                <span className={s.filter}>{char}</span>
                {array.map((mod: any) => (
                  <ModCard
                    mod_pack_id={params.mod_pack_id}
                    key={mod.id}
                    assoc_id={mod.assoc_id}
                    name={mod.name}
                    desc={mod.description}
                    subs={mod.subs}
                    visible={mod.visible}
                  />
                ))}
              </div>
            )
          })}
        </div>
      </AnimatedDiv>}
    </AnimatedDiv>
  )
}