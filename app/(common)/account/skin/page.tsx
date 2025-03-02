'use client'

import { useEffect, useRef, useState } from 'react'

import s from './page.module.css'

import { useUnit } from 'effector-react'
import {
  buyCloakQuery,
  changeSkinTypeQuery,
  deleteCloakQuery,
  getSkinPageQuery,
  uploadCloakQuery,
  uploadSkinQuery
} from './model'

import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Button } from '@/app/_components/Button'
import { Dropzone } from '@/app/_components/Dropzone'
import { Preloader } from '@/app/_components/Preloader'
import { useConfirmModal, useLoad } from '@/app/lib/hooks'
import { decl } from '@/app/lib/string/decl'
import { nanoid } from '@/app/lib/string/nanoid'
import { $common } from '@/app/model'
import { IdleAnimation, SkinViewer } from 'skinview3d'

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
  const skinCanvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!skinCanvas.current) return;
    const skinViewer = new SkinViewer({
        canvas: skinCanvas.current,
        width: 220,
        height: 440,
    });

    skinViewer.camera.position.x = -20;
    skinViewer.camera.position.y = 20;
    skinViewer.zoom = 0.8;
    skinViewer.controls.enableZoom = false;

    skinViewer.animation = new IdleAnimation();

    skinViewer.loadSkin(`https://api-bebra.brownield.ru/uploads/skins/${session.username}.png`);
    if(changeSkinTypeQuery.start(1)) skinViewer.playerObject.skin.modelType = 'slim';
}, [data]);

  return (
    data && <AnimatedDiv>
      <h3 className={s.title}>Установка скина</h3>

      <p className={s.descTitle}>Обратите внимание, расширение файла может быть только PNG.</p>

      <div className={s.skinUpload}>
        {!pendingUploadSkin ? <div className={s.uploadBlock}>
          <div className={s.dropzone}>
           
            <Dropzone
              onChange={file => upload(file, uploadSkinQuery.start)}
            />
          </div>
          {dataUploadSkin && <p className={s.success}>{dataUploadSkin.result}</p>}
          {errorUploadSkin && <p className={s.error}>{(errorUploadSkin as Error).message}</p>}
        </div> : <Preloader />}

        <div className={s.skinBlock}>
          <canvas
            ref={skinCanvas}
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