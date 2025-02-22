import Link from 'next/link'
import s from './Footer.module.css'

export const Footer = () => {
  return (
    <div className={s.footer}>
      <div className={s.wrapper}>
        <div>
          <h3>О проекте</h3>
          <Link href="/">Главная</Link>
          <Link href="/mod-packs">Серверы</Link>
          <Link href="/rules">Правила</Link>
        </div>
        <div>
          <h3>Навигация</h3>
          <Link href="/account">Аккаунт</Link>
          <Link href="/shop">Привилегии</Link>
          <Link href="/launcher">Лаунчер</Link>
          <Link href="/contacts">Помощь</Link>
        </div>
        <div>
          <h3>Разное</h3>
          <Link href="/rules/offer">Публичная оферта</Link>
          <Link href="/rules/secure">Обработка информации</Link>
          <Link href="/contacts">Обратная связь</Link>
          <Link href="/brand">Бренд</Link>
        </div>
        <div>
          <h3>Социальность</h3>
          <a href="https://eviland.ru" target="_Blank" rel="noreferrer">Discord</a>
          <a href="https://eviland.ru" target="_Blank" rel="noreferrer">ВКонтакте</a>
        </div>
      </div>
      <p className={s.credits}>Eviland не аффилирован Mojang и предоставляет пробную бесплатную версию Minecraft. Купить
        лицензию можно на Minecraft.net. Копирование сайта и любых его частей строго запрещено.
      </p>
      <span className={s.creator}>BUILD ID: 07e19f49f34c06706875a4a60d17a95346491823 </span>
    </div>
  )
}