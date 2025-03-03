import { BigArrow } from '@/app/assets'
import { mainFx } from '@/app/lib/requests/common'
import s from './ProjectFacts.module.css'

export const ProjectFacts = async () => {

  const { stats } = await mainFx()

  return (
    <div className={s.overlay}>

      <div className={s.wrapper}>
        <h1 className={s.title}>Eviland - это новый опыт</h1>

        <div className={s.container}>

          <Card
            desc="У нас своя команда разработчиков. Мы сами разрабатываем сайт, лаунчер, моды. Быстро исправляем любые баги и ошибки."
          />

          <Card
            desc="Создаём так, как хотели бы видеть на идеальном проекте: у нас только качественные и оптимизированные сборки, продуманные до мелочей."
          />

          <Card
            desc="Мощное оборудование: средний тпс на всех наших серверах - 20, нет лагов и зависаний. Мы заботимся о комфорте наших игроков."
          />

          <Card
            desc="У нас отзывчивое сообщество. Вам всегда быстро помогут игроки, а Администрация решит любые проблемы и выслушает предложения."
          />

          <Card
            desc="Имеем огромный опыт. Команда Eviland более 5-и лет занимается созданием серверов Minecraft. Мы знаем всё про свою деятельность."
          />

          <Card
            desc="Десятки уникальных решений. Мы сами разработали и внедрили в проект множество уникальных систем, которые нельзя встретить ни на одном проекте."
          />

          <Card
            desc="У нас всё просто. Мы делаем проект для всех: интуитивно понятно, при этом красиво и невероятно функционально."
          />

          <Card
            desc="Нам не всё равно. Мы учитываем любые пожелания, объясняем почему мы делаем проект именно так, помогаем с любыми проблемами."
          />

        </div>

        <div className={s.countsWrapper}>
          <div className={s.countBlock}>
            <h2>{stats.registrations}+</h2>
            <h3>Игроков на проекте</h3>
          </div>
          <div className={s.countBlock}>
            <h2>{stats.active_players}+</h2>
            <h3>Активных игроков в месяц</h3>
          </div>
          <div className={s.countBlock}>
            <h2>1</h2>
            <h3>Продуманная сборока</h3>
          </div>
          <div className={s.countBlock}>
            <h2>{stats.code_lines}+</h2>
            <h3>Строк собственного кода</h3>
          </div>
        </div>
      </div>

    </div>
  )
}

const Card = ({ title, desc }: { title?: string, desc: string }) => {
  return (
    <div className={s.card}>
      <BigArrow />
      <div className={s.info}>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
    </div>
  )
}