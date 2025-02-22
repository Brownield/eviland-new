import { CheckBox } from '@/app/_components/CheckBox'
import s from './BooleanSetting.module.css'

type BooleanSettingProps = {
  loading?: boolean
  desc?: string
  tooltip?: string
  name: string
  values: Record<string, any>
  setValues: (values: Record<string, any>) => void
}

export const BooleanSetting = ({
  loading,
  setValues,
  values,
  name,
  tooltip,
  desc
}: BooleanSettingProps) => {
  return (
    <CheckBox
      disablePadding
      className={s.checkBox}
      disabled={loading}
      onChange={() => setValues({ ...values, [name]: !values[name] })}
      value={Boolean(values[name])}
      placeholder={tooltip}
      annotation={desc}
    />
  )
}