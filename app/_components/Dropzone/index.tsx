import { CSSProperties, useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

import s from './Dropzone.module.css'
import { clsx } from 'clsx'
import { File } from '@/app/assets'

interface DropzoneProps {
  texts?: string[]
  style?: CSSProperties
  className?: string
  onChange: (st: any) => void
}

export const Dropzone = ({ onChange, texts, style, className }: DropzoneProps) => {

  const [ name, setName ] = useState(false)

  const onDrop = useCallback((file: any[]) => {
    setName(file[0].name)
    onChange(file[0])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  return (
    <div
      style={style}
      className={clsx(className, s.overlay, isDragActive && s.dragged, name && s.selected)}
      {...getRootProps()}
    >
      <div className={s.wrapper}>
        <input {...getInputProps()} />
        <File />
        {
          !name ?
            isDragActive ?
              <p>{texts ? texts[0] : 'Отпустите файл сюда...'}</p> :
              <p>{texts ? texts[1] : 'Переместите скин сюда или нажмите для выбора'}</p>
            : <p>{texts ? texts[2] : 'Выбран файл'} {'"' + name + '"'}</p>
        }
      </div>
    </div>
  )
}