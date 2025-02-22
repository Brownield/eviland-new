import s from './Select.module.css'
import React, { CSSProperties, useRef, useState } from 'react'
import { DownArrow, Info, Tick } from '../../assets'
import { clsx } from 'clsx'
import { Prefix } from '@/app/_components/Prefix'
import { useOnClickOutside } from '@/app/lib/hooks'
import { Tip } from '@/app/_components/Tip'

export interface ISelectOption {
  value: any
  name: any
}

interface SelectProps {
  className?: string
  classNameWrapper?: string
  prefix?: string
  placeholder?: string
  tooltip?: string
  annotation?: string
  disabled?: boolean
  value?: any
  style?: CSSProperties,
  options: ISelectOption[]
  onChange?: (val: any) => void
}

export const Select = ({
  className,
  prefix,
  placeholder,
  value,
  onChange,
  options,
  disabled,
  style,
  annotation,
  tooltip,
  classNameWrapper
}: SelectProps) => {

  const [ isOpen, setIsOpen ] = useState(false)

  const change = (id: any) => {
    onChange?.(id)
    setIsOpen(false)
  }

  const ref = useRef<HTMLDivElement>(null)
  useOnClickOutside([ ref ], () => setIsOpen(false), 'mousedown')

  const arr = options.filter(opt => opt.value === value)[0]

  return (
    <div style={style} className={clsx(s.wrapper, className, disabled && s.disabled)}>
      {prefix && <Prefix>{prefix}</Prefix>}
      <div ref={ref} className={s.wrapperBlock}>
        <button
          onClick={e => {
            e.preventDefault()
            setIsOpen(!isOpen)
          }}
          className={clsx(s.input, isOpen && s.opened)}
        >
          <p className={s.activeOption}>{arr ? arr.name : placeholder}</p>
          <DownArrow />
        </button>
        {isOpen && <div className={clsx(s.selectWrapper, classNameWrapper)}>
          <div className={s.select}>
            {options.map(opt => (
              <div
                key={opt.value}
                onClick={(opt.value || opt.value === 0) ? () => change(opt.value) : undefined}
                className={clsx(s.option, (!opt.value && opt.value !== 0) && s.cleared)}
              >
                {opt.name}
                {opt.value === value ? <Tick /> : null}
              </div>
            ))}
          </div>
        </div>}
      </div>
      {tooltip && <p className={s.tooltip}>
        {tooltip}

        {annotation && <Tip
          content={annotation}
          config={{ placement: 'top' }}
        >
          {ref => <div ref={ref} className={s.annotationIcon}><Info /></div>}
        </Tip>}
      </p>}
    </div>
  )
}