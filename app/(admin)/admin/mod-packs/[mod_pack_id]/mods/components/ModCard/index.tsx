'use client'

import { Tip } from '@/app/_components/Tip'
import { CloseEye, Eye, Info, Trash } from '@/app/assets'
import { useConfirmModal } from '@/app/lib/hooks'
import { clsx } from 'clsx'
import { CSSProperties, MouseEventHandler } from 'react'

import s from './ModCard.module.css'
import { useUnit } from 'effector-react'
import { deleteModQuery, toggleVisibleModQuery } from '@/app/(admin)/admin/mod-packs/[mod_pack_id]/mods/model'

interface ModCardProps {
  assoc_id: number
  mod_pack_id: number
  visible: boolean
  name: string
  desc: string
  className?: string
  subs?: any[]
  style?: CSSProperties
  onContextMenu?: MouseEventHandler<HTMLDivElement>
}

export const ModCard = ({
  assoc_id,
  visible,
  name,
  desc,
  subs,
  className,
  style,
  mod_pack_id,
  onContextMenu
}: ModCardProps) => {

  const { start: deleteMod } = useUnit(deleteModQuery)
  const { start: toggleVisibleMod } = useUnit(toggleVisibleModQuery)

  const toggleVisible = () => toggleVisibleMod({ mod_pack_id: mod_pack_id, assoc_id: assoc_id })

  const open = useConfirmModal({
    content: <p>Вы уверены, удалить этот мод из сборки?</p>,
    onAccept: assoc => deleteMod({ mod_pack_id: mod_pack_id, assoc_id: assoc }),
    acceptName: 'Да, удалить'
  })

  return (
    <>
      <div title={'ID ассоциации: ' + assoc_id} className={s.modWrapper}>
        <div onContextMenu={onContextMenu} style={style} className={clsx(s.mod, className)}>
          <p className={s.name}>
            {name}
            {desc && <Tip
              content={desc}
              config={{ placement: 'top' }}
            >
              {ref => <div ref={ref} className={s.info}><Info /></div>}
            </Tip>}
          </p>
        </div>

        <div onClick={toggleVisible} className={clsx(s.icon, s.visible)}>
          {visible ? <Eye /> : <CloseEye />}
        </div>

        <div onClick={() => open(assoc_id)} className={clsx(s.icon, s.trash)}>
          <Trash />
        </div>

      </div>

      {subs && subs.map((mod: any) => (
        <ModCard
          mod_pack_id={mod_pack_id}
          className={s.subMod}
          key={mod.id}
          name={mod.name}
          visible={mod.visible}
          desc={mod.description}
          assoc_id={mod.assoc_id}
        />
      ))}

    </>
  )
}