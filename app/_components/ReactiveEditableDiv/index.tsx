import { useEffect, useRef, useState } from 'react'

interface EditableReactiveDiv {
  value?: string
  disabled?: boolean
  className?: string
  onChange?: (value: string) => void
}

export const EditableReactiveDiv = ({
  value = '',
  onChange,
  disabled,
  className
}: EditableReactiveDiv) => {

  const [ currentValue, setCurrentValue ] = useState(value)
  const divRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (document.activeElement !== divRef.current) {
      if (divRef.current) {
        divRef.current.innerHTML = value
      }
    }
  }, [ value ])

  useEffect(() => {
    onChange?.(currentValue)
  }, [ currentValue ])

  useEffect(() => {
    if (divRef.current) {
      const onInput = (event: any) => {
        setCurrentValue(event.target.innerHTML)
      }
      divRef.current.addEventListener('input', onInput)
      return () => {
        divRef?.current?.removeEventListener('input', onInput)
      }
    }
  }, [ divRef ])

  return (
    <div
      ref={divRef}
      contentEditable={!disabled}
      className={className}
      suppressContentEditableWarning={true}
    />
  )
}