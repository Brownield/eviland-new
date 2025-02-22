import { DownArrow } from '@/app/assets'

import s from './page.module.css'
import { clsx } from 'clsx'

export default function ContactPage() {
  return (
    <div className={s.template}>
      <div className={s.overlay}>
        <h2>Нужна помощь? Оперативно поможем</h2>
        <p>Свяжитесь с нами и мы решим любой вопрос, будь то сотрудничество или помощь с игрой. Обычно, мы отвечаем в
          течение нескольких минут.</p>
        <div className={s.wrapper}>
          <a rel="noreferrer" target="_Blank" href="https://ds.elician.ru" className={s.card}>
            <h3>Discord</h3>
            <p>Присоединяйтесь к серверу и находите канал помощи. Если нужна личная связь, напишите любому
              администратору
              из списка.</p>
            <p className={s.link}>Перейти на discord.com <DownArrow /></p>
          </a>

          <a rel="noreferrer" target="_Blank" href="https://vk.elician.ru" className={s.card}>
            <h3>ВКонтакте</h3>
            <p>У нашей группы открытые сообщения, пишите - вам ответят максимально быстро.</p>
            <p className={s.link}>Перейти на vk.com <DownArrow /></p>
          </a>

          <a rel="noreferrer" target="_Blank" href="https://forum.elician.ru" className={s.card}>
            <h3>Форум</h3>
            <p>Переходите на наш форум, задайте любой вопрос там, вам поможет сообщество или администраторы.</p>
            <p className={s.link}>Перейти на наш форум <DownArrow /></p>
          </a>

          <div className={clsx(s.card, s.disabled)}>
            <h3>Почта</h3>
            <p>Напишите на <span>support@elician.ru</span>. Письма на почту обрабатываются до 1 недели.</p>
          </div>

          <a
            rel="noreferrer" target="_Blank"
            href="https://forum.elician.ru/index.php?/topic/41-частые-проблемы-в-лаунчере-и-клиентах-и-их-решения/"
            className={s.card}
          >
            <h3>Частые вопросы</h3>
            <p>Возможно, вашу проблему уже не раз решали, найдите свою проблему в теме частых вопросах.</p>
          </a>
        </div>
      </div>
    </div>
  )
}