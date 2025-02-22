'use client'

import { useEffect } from 'react'

import s from './error.module.css'
import { Button } from '@/app/_components/Button'
import { ProjectError } from '@/app/lib/errors/ProjectError'

export default function Error({
  error,
  reset
}: {
  error: Error
  reset: () => void
}) {

  useEffect(() => {
    console.error(error)
  }, [ error ])

  return (
    <div className={s.overlay}>
      <div className={s.block}>
        {error instanceof ProjectError ? <h3>При загрузке произошла ошибка</h3> : <h2>Упс... ошибочка</h2>}

        {error instanceof ProjectError ? <p>{error.message}</p> :
          <p>К сожалению, у нас что-то пошло не так, перезагрузите страницу, используя Ctrl + F5, и, если ошибка
            останется, обратитесь к администрации или повторите попытку позднее. Если вы зашли с мобильного устройства,
            очистите кеш в настройках браузера.</p>}

        {!(error instanceof ProjectError) && <Button onClick={reset}>
          Попробовать снова
        </Button>}
      </div>
    </div>
  )
}