import s from './Title.module.css'
import { useUnit } from 'effector-react'
import { $title, changeTitle } from '@/app/(common)/articles/[address]/model'
import { EditableReactiveDiv } from '@/app/_components/ReactiveEditableDiv'

type TitleProps = {
  editMode: boolean
}

export const Title = ({ editMode }: TitleProps) => {

  const title = useUnit($title)
  const change = useUnit(changeTitle)

  const onChange = (value: string) => {
    if (!value) return
    change(value)
  }

  return (
    <EditableReactiveDiv
      className={s.title}
      value={title}
      onChange={onChange}
      disabled={!editMode}
    />
  )
}