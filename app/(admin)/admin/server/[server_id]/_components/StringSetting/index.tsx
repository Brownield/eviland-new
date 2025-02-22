import { Input } from '@/app/_components/Input'
import s from './StringSetting.module.css'

type StringSettingProps = {
  loading?: boolean
  type?: 'text' | 'number'
  desc?: string
  placeholder?: string
  tooltip?: string
  name: string
  values: Record<string, any>
  setValues: (values: Record<string, any>) => void
}

export const StringSetting = ({
  loading,
  setValues,
  values,
  name,
  tooltip,
  placeholder,
  desc,
  type = 'text'
}: StringSettingProps) => {
  return (
    <Input
      classNameOverlay={s.input}
      spellCheck={false}
      type={type}
      disabled={loading}
      onChange={e => setValues({
        ...values,
        [name]: type === 'number' ? Number(e.target.value) : (e.target.value === '' ? null : e.target.value)
      })}
      tooltip={tooltip}
      value={values[name]}
      annotation={desc}
      placeholder={placeholder}
    />
  )
}