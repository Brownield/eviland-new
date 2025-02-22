import { Download, Logo, LogoSocial, LogoSocialMetalic } from '@/app/assets'
import { Metadata } from 'next'
import s from './page.module.css'

export const metadata: Metadata = {
  title: 'Бренд проекта Eviland'
}

export default function BrandPage() {
  return (
    <div className={s.wrapper}>
      <header className={s.header}>
        <div className={s.content}>
          <div className={s.desc}>
            <h1>Бренд Eviland</h1>
            <p>Команда Eviland на протяжении многих лет создаёт общедоступные сервера Minecraft,
              чтобы вы могли играть со своими друзьями каждый день в любое время. Мы обслуживаем тысячи пользователей и
              нам важно, чтобы
              о нашем проекте знали и узнавали в любых местах.</p>
          </div>
          <div className={s.logo}>
            <Logo />
          </div>
        </div>
      </header>
      <main className={s.main}>
        <div className={s.container}>
          <h2>Логотип проекта</h2>
          <p>Вы можете использовать наш логотип в своих видео и фото материалах.
            Пожалуйста, не изменяйте формы логотипа, которые мы предоставляем: не меняйте их пропорции, цвета и форму.
            Также не стоит использовать старые версии логотипа - оригинальный знак всегда находится на этой
            странице.</p>
          <div className={s.wrapperBoxes}>
            <div className={s.boxWrapper}>
              <h4>Основной</h4>
              <div className={s.logoBox}>
                <Logo />
                <div className={s.download}>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/main.svg"
                    download="EvilandLogo.svg"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .svg
                  </a>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/main1024.png"
                    download="EvilandLogo.png"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .png
                  </a>
                </div>
              </div>
            </div>
            <div className={s.boxWrapper}>
              <h4>Социальный</h4>
              <div className={s.logoBox + ' ' + s.dark}>
                <LogoSocial />
                <div className={s.download}>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/social.svg"
                    download="EvilandSocialLogo.svg"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .svg
                  </a>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/social1024.png"
                    download="EvilandSocialLogo.png"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .png
                  </a>
                </div>
              </div>
            </div>
            <div className={s.boxWrapper}>
              <h4>Социальный металик</h4>
              <div className={s.logoBox + ' ' + s.dark}>
                <LogoSocialMetalic />
                <div className={s.download}>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/metalic.svg"
                    download="EvilandSocialMetalicLogo.svg"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .svg
                  </a>
                  <a
                    href="https://cdn.elician.ru/shared/web/logo/metalic1024.png"
                    download="EvilandSocialMetalicLogo.png"
                    target="_Blank"
                    rel="noopener noreferrer"
                    className={s.downloadButton}
                  >
                    <Download /> Скачать .png
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={s.container}>
          <h2>Цвета</h2>
          <p>У нас есть основные цвета. Наши цвета узнаваемые, используйте их, если хотите указывать именно наш бренд.
            Пожалуйста, не изменяйте наши цвета при указании нашего бренда.</p>
          <div className={s.colorsWrappers}>
            <div style={{ backgroundColor: '#99126b' }} className={s.color + ' ' + s.white}>
              <h3>Основной цвет</h3>
              <div className={s.scheme}>
                <p>HEX <span>#99126b</span></p>
                <p>RGB <span>51, 199, 103</span></p>
                <p>CMYK <span>74, 0, 48, 22</span></p>
              </div>
            </div>
            <div style={{ backgroundColor: '#ACB9C9' }} className={s.color + ' ' + s.white}>
              <h3>Цвет текста</h3>
              <div className={s.scheme}>
                <p>HEX <span>#ACB9C9</span></p>
                <p>RGB <span>173, 185, 201</span></p>
                <p>CMYK <span>14, 8, 0, 21</span></p>
              </div>
            </div>
            <div style={{ backgroundColor: '#23272A' }} className={s.color + ' ' + s.white}>
              <h3>Заголовки</h3>
              <div className={s.scheme}>
                <p>HEX <span>#23272A</span></p>
                <p>RGB <span>35, 39, 42</span></p>
                <p>CMYK <span>17, 7, 0, 84</span></p>
              </div>
            </div>

            <div style={{ backgroundColor: '#FA6977' }} className={s.color + ' ' + s.white}>
              <h3>Розовый</h3>
              <div className={s.scheme}>
                <p>HEX <span>#FA6977</span></p>
                <p>RGB <span>250, 105, 119</span></p>
                <p>CMYK <span>0, 58, 52, 2</span></p>
              </div>
            </div>

            <div style={{ backgroundColor: '#FFFFFF' }} className={s.color + ' ' + s.black}>
              <h3>Белый</h3>
              <div className={s.scheme}>
                <p>HEX <span>#FFFFFF</span></p>
                <p>RGB <span>255, 255, 255</span></p>
                <p>CMYK <span>0, 0, 0, 0</span></p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}