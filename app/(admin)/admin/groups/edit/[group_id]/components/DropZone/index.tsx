import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

import { File } from '@/app/assets'

import s from './DropZone.module.css'

interface DropZoneProps {
  img: ArrayBuffer | null
  onChange: (res: ArrayBuffer | null) => void
}

export const DropZone = ({ onChange, img }: DropZoneProps) => {

  const [ name, setName ] = useState<string | undefined>(undefined)

  const onDrop = useCallback((file?: File[]) => {

    if (file) {
      let first_file = file[0]
      setName(first_file.name)

      let reader = new FileReader()
      reader.readAsDataURL(first_file)
      reader.onloadend = function () {
        onChange(reader.result as ArrayBuffer)
      }
    }
  }, [ onChange ])

  const { getRootProps, getInputProps } = useDropzone({ onDrop })

  return (
    <div className={s.uploadImage} {...getRootProps()}>
      <div className={s.wrapperUpload}>
        <input {...getInputProps()} />
        {img ? <p><img className={s.image} alt={name} src={img as unknown as string} /></p> : <File />}
      </div>
    </div>
  )
}