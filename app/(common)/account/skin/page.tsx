'use client'

import { useEffect, useState } from 'react'

import s from './page.module.css'

import { clsx } from 'clsx'
import { useUnit } from 'effector-react'
import {
  buyCloakQuery,
  changeSkinTypeQuery,
  deleteCloakQuery,
  getSkinPageQuery,
  uploadCloakQuery,
  uploadSkinQuery
} from './model'

import { $common } from '@/app/model'
import { API_URL } from '@/app/lib/config'
import { Preloader } from '@/app/_components/Preloader'
import { Button } from '@/app/_components/Button'
import { decl } from '@/app/lib/string/decl'
import { nanoid } from '@/app/lib/string/nanoid'
import { useConfirmModal, useLoad } from '@/app/lib/hooks'
import { Dropzone } from '@/app/_components/Dropzone'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function SkinPage() {

  useLoad(getSkinPageQuery)

  const { session } = useUnit($common)

  const [ salt, setSalt ] = useState(nanoid())

  const { data } = useUnit(getSkinPageQuery)
  const { pending: pendingBuyCloak } = useUnit(buyCloakQuery)
  const { pending: pendingDeleteCloak, data: dataDeleteCloak } = useUnit(deleteCloakQuery)
  const { pending: pendingUploadSkin, data: dataUploadSkin, error: errorUploadSkin } = useUnit(uploadSkinQuery)
  const { pending: pendingUploadCloak, data: dataUploadCloak, error: errorUploadCloak } = useUnit(uploadCloakQuery)

  const upload = (file: any, uploader: any) => {
    let data = new FormData()
    data.append('file', file, file.name)

    uploader(data)
  }

  const open = useConfirmModal({
    content: <p>Обратите внимание, с вашего аккаунта
      спишется {decl('{} монета', '{} монеты', '{} монет', data?.price)}. Вы уверены
      что хотите продолжить?</p>,
    onAccept: () => buyCloakQuery.start(),
    acceptName: 'Продолжить'
  })

  useEffect(() => setSalt(nanoid()), [ dataUploadCloak, dataUploadSkin, dataDeleteCloak ])

  return (
    data && <AnimatedDiv>
      <h3 className={s.title}>Установка скина</h3>

      <p className={s.descTitle}>Обратите внимание, расширение файла может быть только PNG. Формат скина (Alex или
        Steve) поможет выбрать
        правильное отображение скина.</p>

      <div className={s.skinUpload}>
        {!pendingUploadSkin ? <div className={s.uploadBlock}>
          <div className={s.dropzone}>
            <div className={s.format}>
              <p
                onClick={() => data.format !== 1 && changeSkinTypeQuery.start(1)}
                className={clsx(s.card, data.format === 1 && s.active)}
              >Alex</p>
              <p
                onClick={() => data.format !== 2 && changeSkinTypeQuery.start(2)}
                className={clsx(s.card, data.format === 2 && s.active)}
              >Steve</p>
            </div>
            <Dropzone
              onChange={file => upload(file, uploadSkinQuery.start)}
            />
          </div>
          {dataUploadSkin && <p className={s.success}>{dataUploadSkin.result}</p>}
          {errorUploadSkin && <p className={s.error}>{(errorUploadSkin as Error).message}</p>}
        </div> : <Preloader />}

        <div className={s.skinBlock}>
          <img
            alt={'Skin player: ' + session.username}
            src={'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + '&mode=1&fields=noClock&hands=' + Number(data.format + 2) + '&salt=' + salt}
          />
          <hr />
          <img
            alt={'Skin player: ' + session.username}
            src={'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + '&mode=2&fields=noClock&hands=' + Number(data.format + 2) + '&salt=' + salt}
          />
        </div>
      </div>

      <h3 className={s.title} style={{ marginTop: '15px' }}>Добавление плаща</h3>
      {!data.can_set_cloak ? (
        <>
          <p className={s.descTitle}>Вы можете купить возможность устанавливать плащи
            за {decl('{} монета', '{} монеты', '{} монет', data.price)}</p>
          <Button
            loading={pendingBuyCloak}
            onClick={open}
            className={s.buyCloak}
          >
            Купить за {decl('{} монета', '{} монеты', '{} монет', data.price)}
          </Button>
        </>
      ) : (
        <>
          <p className={s.descTitle}>Вы можете загрузить игровой плащ, он будет отображаться в игре на всех серверах</p>

          <div className={s.skinUpload}>
            {!pendingUploadCloak ? <div className={s.uploadBlock}>
              <div className={s.dropzone}>
                <Dropzone
                  onChange={file => upload(file, uploadCloakQuery.start)}
                  texts={[
                    'Отпустите файл сюда...',
                    'Переместите плащ сюда или нажмите для выбора',
                    'Выбран файл'
                  ]}
                />
                {data?.isHaveCloak && !pendingDeleteCloak && (
                  <Button
                    secondary
                    errored
                    className={s.delete}
                    onClick={() => deleteCloakQuery.start()}
                  >
                    Удалить
                  </Button>
                )}
              </div>
              {dataUploadCloak && <p className={s.success}>{dataUploadCloak.result}</p>}
              {errorUploadCloak && <p className={s.error}>{(errorUploadCloak as Error).message}</p>}
            </div> : <Preloader />}
            <div className={s.skinBlock}>
              <img
                alt={'Skin with clock player: ' + session.username}
                src={'https://api-bebra.brownield.ru/uploads/skins/Brownield.png' + '&mode=2&hands=' + Number(data.format + 2) + '&salt=' + salt}
              />
            </div>
          </div>
        </>
      )}
    </AnimatedDiv>
  )
}