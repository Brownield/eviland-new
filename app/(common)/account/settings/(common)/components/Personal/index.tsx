import { changePersonalQuery } from '@/app/(common)/account/settings/(common)/model'
import { Button } from '@/app/_components/Button'
import { Input } from '@/app/_components/Input'
import { Prefix } from '@/app/_components/Prefix'
import { Select } from '@/app/_components/Select'
import { useQueryError } from '@/app/lib/hooks'
import { useUnit } from 'effector-react'
import { useState } from 'react'
import s from './Personal.module.css'

export const Personal = ({ state }: { state: any }) => {

  const selectYear = new Date().getFullYear() - 8

  const [ gender, setGender ] = useState(state.gender)
  const [ name, setName ] = useState(state.session.userInfo.name)
  const [ day, setDay ] = useState(state.day)
  const [ month, setMonth ] = useState(state.month)
  
  const [ year, setYear ] = useState(state.year)

  const { pending, start: changeQuery } = useUnit(changePersonalQuery)
  const { isError, message } = useQueryError(changePersonalQuery)

  const change = (executor: any, value: any) => {
    executor(value)
    changePersonalQuery.reset()
  }

  return (
    <>
      <div className={s.inputsLine}>
        {pending ? <div className={s.blackout} /> : null}
        <Input
          prefix="Имя"
          placeholder="Введите имя"
          disablePadding
          value={name}
          onChange={e => change(setName, e.target.value)}
        />
        <Select
          options={[
            { name: 'Мужской', value: 1 },
            { name: 'Женский', value: 2 }
          ]}
          value={gender}
          onChange={value => change(setGender, value)}
          prefix="Пол"
          placeholder="Выберите пол"
        />
        <div>
          <Prefix>Дата рождения</Prefix>
          <div className={s.birth}>
            <Select
              options={[ ...Array(31) ].map((_, ix) => ({ name: ix + 1, value: ix + 1 }))}
              value={day}
              onChange={value => change(setDay, value)}
              placeholder="День"
              
            />
            <Select
              options={[
                { name: 'Января', value: 1 },
                { name: 'Февраля', value: 2 },
                { name: 'Марта', value: 3 },
                { name: 'Апреля', value: 4 },
                { name: 'Мая', value: 5 },
                { name: 'Июня', value: 6 },
                { name: 'Июля', value: 7 },
                { name: 'Августа', value: 8 },
                { name: 'Сентября', value: 9 },
                { name: 'Октября', value: 10 },
                { name: 'Ноября', value: 11 },
                { name: 'Декабря', value: 12 }
              ]}
              value={month}
              onChange={value => change(setMonth, value)}
              placeholder="Месяц"
            />
            <Select
              options={[ ...Array(120) ].map((_, idx) => ({ name: selectYear - idx, value: selectYear - idx }))}
              value={year}
              onChange={value => change(setYear, value)}
              placeholder="Год"
            />
          </div>
        </div>
      </div>
      <div className={s.result}>
        <Button
          disabled={(
            gender === state.gender &&
            day === state.day &&
            month === state.month &&
            name === (state.name ? state.name : '') &&
            year === state.year
          )}
          onClick={() => changeQuery({
            name: name,
            gender: gender,
            day: day,
            month: month,
            year: year
          })}
          className={s.save}
        >
          Сохранить
        </Button>
        {isError ? <p className={s.error}>{message}</p> : null}
      </div>
    </>
  )
}