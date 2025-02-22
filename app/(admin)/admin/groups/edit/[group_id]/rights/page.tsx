'use client'

import s from './page.module.css'
import { Input } from '@/app/_components/Input'
import { TextArea } from '@/app/_components/TextArea'
import { DropZone } from '../components/DropZone'
import { Button } from '@/app/_components/Button'
import { Draggble } from '../components/Draggble'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useEffect, useState } from 'react'
import { useUnit } from 'effector-react'
import { getGroupQuery } from '../model'
import { addRightQuery, deleteRightQuery, resortRightQuery } from './model'

export default function RightsGroupPage() {

  const { data: group, pending: pendingGet } = useUnit(getGroupQuery)
  const { start: add, data: data, pending } = useUnit(addRightQuery)
  const { start: deleteRight } = useUnit(deleteRightQuery)
  const { start: resort } = useUnit(resortRightQuery)

  const [ state, setState ] = useState<any>(false)
  const [ desc, setDesc ] = useState('')
  const [ about, setAbout ] = useState('')
  const [ image, setImage ] = useState<ArrayBuffer | null>(null)

  useEffect(() => {
    if (data) {
      setDesc('')
      setAbout('')
      setImage(null)
    }
  }, [ data ])

  return (
    <AnimatedDiv className={s.container}>
      <div className={s.addRight}>
        <h3 className={s.title}>Добавление права</h3>

        <Input
          disabled={pending}
          tooltip="Будет отображено в магазине"
          autoComplete="off"
          onChange={e => setDesc(e.target.value)}
          value={desc}
          placeholder="Описание права*"
        />

        <TextArea
          disabled={pending}
          tooltip="Отображается при наведении"
          overlayClassName={s.area}
          onChange={e => setAbout(e.target.value)}
          value={about}
          placeholder="Подробное описание. Отображается при наведении на право в магазине"
        />

        <DropZone
          onChange={setImage}
          img={image}
        />

        <div className={s.sendWrapper}>
          <Button
            disabled={!desc}
            loading={pending}
            onClick={() => add({ desc: desc, group_id: group.id, about: about, image: image })}
          >Добавить</Button>

          {data && <p className={s.success}>{data.message}</p>}
        </div>
      </div>

      {group.rights?.length > 0 && !pendingGet && <div className={s.rightsContainer}>
        <h3 className={s.title}>Список прав</h3>
        <div style={{ height: (group.rights?.length * 43) + 'px' }}>
          <Draggble
            items={group.rights}
            deleteHandler={id => deleteRight({ right_id: id, group_id: group.id })}
            resortHandler={resort}
            hoverHandler={setState}
          />
        </div>
      </div>}

      {group.rights?.length > 0 && <div className={s.infoBlock}>
        <h3 className={s.title}>Подробная информация</h3>
        {!state ? <p>Право не выбрано</p> : (
          <div className={s.info}>
            {state.about ? <p>{state.about}</p> : <p>Описание не установлено</p>}
            {state.image && <img alt="right sub info" src={state.image} className={s.imageRight} />}
          </div>
        )}
      </div>}
    </AnimatedDiv>
  )
}