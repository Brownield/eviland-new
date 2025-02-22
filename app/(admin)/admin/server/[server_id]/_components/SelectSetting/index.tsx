import s from './SelectSetting.module.css'
import { ISelectOption, Select } from '@/app/_components/Select'

type SelectSettingProps = {
  loading?: boolean
  desc?: string
  tooltip?: string
  name: string
  values: Record<string, any>
  options: ISelectOption[]
  setValues: (values: Record<string, any>) => void
}

export const SelectSetting = ({
  loading,
  setValues,
  values,
  name,
  tooltip,
  desc,
  options
}: SelectSettingProps) => {
  return (
    <Select
      className={s.select}
      disabled={loading}
      onChange={val => setValues({ ...values, [name]: Number(val - 1) })}
      value={values[name] + 1}
      tooltip={tooltip}
      annotation={desc}
      options={options}
    />
  )
}