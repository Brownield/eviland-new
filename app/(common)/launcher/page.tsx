import { DownloadButton } from '@/app/(common)/launcher/components/DownloadButton'
import { ParallaxTop } from '@/app/_components/ParallaxTop'
import { Download, Mac, Windows } from '@/app/assets'
import { launcherFx } from '@/app/lib/requests/common'
import { Metadata } from 'next'
import s from './page.module.css'

export const metadata: Metadata = {
  title: 'Скачать наш лаунчер - Eviland'
}

export default async function Launcher() {

  const os = 'win'

  const { links } = await launcherFx()

  return (
    <div className={s.overlay}>
      <ParallaxTop image="https://api-bebra.brownield.ru/shared/загруженное.png">
        <h1>Портал в наш мир для тебя</h1>
        <h2>Eviland Client</h2>
        <a
          href={os === 'win' ? links.windows.new : links.linux} download target="_Blank"
          rel="noopener noreferrer" className={s.button}
        >
          <Download /> Скачать для {os === 'win' ? 'Windows' : (os === 'mac' ? 'MacOS' : 'Linux')}
        </a>
      </ParallaxTop>
      <main className={s.main}>
        <div className={s.mainTitle}>
          <h2>Приключения ждут</h2>
          <p>Играйте где хотите и когда хотите, Eviland доступен в любое время суток для вас и ваших друзей</p>
        </div>
        <div className={s.systems}>
          <div className={s.system}>
            <h3><Windows /> Windows</h3>
            <p>Windows 10 или новее</p>
            <DownloadButton
              points={[
                {
                  href: links.windows.new,
                  ext: '.exe',
                  platform: 'Windows x64'
                }
              ]}
            />
          </div>
          <div className={s.system}>
            <h3><Mac /> Mac OS</h3>
            <p>Mac OS X или новее</p>
            <DownloadButton
              points={[
                {
                  href: links.macos.new,
                  ext: '.dmg',
                  platform: 'MacOS Apple Silicon'
                },
                {
                  href: links.macos.intel,
                  ext: '.dmg',
                  platform: 'MacOS x64 (Intel)'
                }
              ]}
            />

          </div>
          {/*<div className={s.system}>*/}
          {/*  <h3><Linux /> Linux</h3>*/}
          {/*  <p>Любая система с Java</p>*/}

          {/*  <DownloadButton points={[*/}
          {/*    {*/}
          {/*      href: links.linux,*/}
          {/*      ext: '.jar',*/}
          {/*      platform: 'Linux (All Platforms)'*/}
          {/*    }*/}
          {/*  ]} />*/}

          {/*</div>*/}
        </div>
        <div className={s.mainTitle}>
          <h2>Наш лаунчер уникальный</h2>
          <p>Мы сами разработали наш лаунчер, он быстрый, функциональный, полностью интегрирован в экосистему проекта и
            имеет множество
            индивидуальных функций, не имеющих аналогов. Мы постоянно обновляем лаунчер, поэтому играть с него - одно
            удовольствие.</p>
        </div>
        <div className={s.mainTitle}>
          <h2>Системные требования</h2>
          <p>Проверьте, соответствует ли ваше устройство требованиям игры</p>
        </div>
        <div className={s.requirements}>
          <div className={s.requirement}>
            <h3>Минимально</h3>
            <p>64-разрядные система и процессор</p>
            <p>4GB оперативной памяти</p>
            <p>Процессор Intel Core i3-3210 3,2 ГГц / AMD A8-7600 APU 3,1 ГГц или эквивалент</p>
            <p>15ГБ свободного пространства</p>
            <p>Широкополосное подключение <br /> к интернету</p>
          </div>
          <div className={s.requirement}>
            <h3>Рекомендуется</h3>
            <p>8GB оперативной памяти</p>
            <p>Процессор Intel Core i5-4690 3,5 ГГц / AMD A10-7800 APU 3,5 ГГц или эквивалент</p>
            <p>25ГБ свободного пространства на SSD</p>
            <p>Широкополосное подключение <br /> к интернету</p>
            <p>Для Mac рекомендуется чип Apple Silicon</p>
          </div>
        </div>
        <div className={s.mainTitle}>
          <h2>Возникли проблемы?</h2>
          <p>Возможно, вашу проблему уже решили, прочитайте о частых проблемах и их решении тут</p>
        </div>
        <div className={s.errors}>
          <div className={s.error}>
            <h3>Система Windows блокирует угрозу</h3>
            <p>Нажмите {'"'}Подробнее{'"'}, а далее {'"'}выполнить в любом случае{'"'}. Не волнуйтесь, наш лаунчер не
              содержит вирусов.
              Вы можете проверить файл лаунчера на VirusTotal для достоверности</p>
          </div>
          <div className={s.error}>
            <h3>Игра на MacOS не запускается из-за ERRNO</h3>
            <p>Такое бывает, если система блокирует запуск сторонних программ в лаунчере (запуск игры). Для исправления
              выполните команду <br />
              <b>chmod -R 777 /Users/[username]/Eviland/storage/jvms/java8-macos-arm64/bin/java</b>
              <br />
              в терминале.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}