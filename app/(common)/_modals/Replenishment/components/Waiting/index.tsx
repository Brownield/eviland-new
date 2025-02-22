import s from './Waiting.module.css'
import React from 'react'
import { LargeLoader } from '@/app/_components/LargeLoader'
import { Button } from '@/app/_components/Button'
import { sumQuery, waitController, waitQuery } from '@/app/(common)/_modals/Replenishment/model'

export const Waiting = () => {

  const reset = () => {
    sumQuery.reset()
    waitQuery.reset()

    waitController.abort('Cancelled by user')
  }

  return (
    <div className={s.loader}>
      <div className={s.loaderContent}>
        <LargeLoader />
        <h3>Происходит оплата</h3>
        <p className={s.desc}>Подождите, пока произойдёт оплата. Если вы передумали или случайно закрыли окно, нажмите
          отмена.</p>

        <Button
          errored
          secondary
          onClick={reset}
        >Отмена
        </Button>
      </div>
    </div>
  )
}