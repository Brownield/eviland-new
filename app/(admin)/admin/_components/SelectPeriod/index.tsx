import React from 'react'

import s from './SelectPeriod.module.css'
import { Select } from '@/app/_components/Select'

interface SelectPeriodProps {
  loading?: boolean
  month: any
  year: any
  setMonth: (v: any) => void
  setYear: (v: any) => void
}

export const SelectPeriod = ({ loading, month, year, setMonth, setYear }: SelectPeriodProps) => {
  return (
    <div className={s.selectPeriod}>
      <Select
        disabled={loading}
        className={s.selectMonth}
        options={[
          { name: 'Январь', value: 1 },
          { name: 'Февраль', value: 2 },
          { name: 'Март', value: 3 },
          { name: 'Апрель', value: 4 },
          { name: 'Май', value: 5 },
          { name: 'Июнь', value: 6 },
          { name: 'Июль', value: 7 },
          { name: 'Август', value: 8 },
          { name: 'Сентябрь', value: 9 },
          { name: 'Октябрь', value: 10 },
          { name: 'Ноябрь', value: 11 },
          { name: 'Декабрь', value: 12 }
        ]}
        value={month}
        onChange={setMonth}
        placeholder="Месяц"
      />

      <Select
        disabled={loading}
        options={[ ...Array(5) ].map((_, idx) => ({
          name: new Date().getFullYear() - idx,
          value: new Date().getFullYear() - idx
        }))}
        value={year}
        onChange={setYear}
        placeholder="Год"
      />
    </div>
  )
}