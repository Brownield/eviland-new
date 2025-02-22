import { Metadata } from 'next'
import s from './Factory.module.css'

export const metadata: Metadata = {
  title: 'Factory - новый индустриальный сервер'
}

export default function FactoryPromoPage() {
  return (
    <div className={s.overlay}>

      <div className={s.headerWrapper}>
        <header className={s.header}>
          <div>
            <h1>В мире иных технологий - <span className={s.yellow}>Factory</span></h1>
            <h2>Новая уникальная индустриальная сборка проекта Eviland, созданная, чтобы предоставить вам новый опыт
              технологического Minecraft.</h2>
            <h3>Уже в марте.</h3>
          </div>
        </header>
      </div>

      <div className={s.block}>

        <div className={s.blockContainer}>
          <h1 className={s.bigTitle}>Продумали ваш геймплей до мелочей</h1>

          <h2 className={s.bigSubTitle}>Подробнее о том, что мы предлагаем.</h2>

          <div className={s.subBlock}>

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}>Абсолютно новый <span className={s.yellow}>Hi-Tech</span><br />сервер
                на <span className={s.yellow}>1.12.2</span></h2>

              <p className={s.mainText}>Мы создали этот сервер абсолютно с нуля, учитывая современные потребности
                серверов Minecraft, чтобы играть было интереснее чем когда-либо ранее!</p>

              <p className={s.mainText}>Собрали для вас более сотни технических модов, которые помогают раскрыть всю
                мощь технологического Minecraft!</p>

              <p className={s.mainText}>Мы уделили внимание каждому аспекту игры и создали неповторимую атмосферу
                сервера. Находиться на Factory приятно.</p>
            </div>

            <div className={s.ph + ' ' + s.photo0} />

          </div>

          <div className={s.subBlock}>

            <div className={s.ph + ' ' + s.photo1} />

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}>Уникальные и авторские <br /><span
                className={s.purple}
              >крафты</span> и <span
                className={s.purple}
              >квесты</span></h2>

              <p className={s.mainText}>Наша команда разработала для ваc более 500 квестов, которые расскажут вам о
                механиках
                сервера максимально подробно! Мы играли на наших серверах и уверены, что вам будет интересно.</p>

              <p className={s.mainText}>Изменили и продумали тысячи крафтов, каждый из которых учитывает общее развитие
                на сервере.</p>

              <p className={s.mainText}>Развиваем наши сервера! С каждым обновлением на сервере появляется всё больше
                крафтов и квестов, чтобы игровой процесс не наскучил.</p>
            </div>

          </div>

          <div className={s.subBlock}>

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}><span
                className={s.green}
              >Продуманная</span> генерация <br /><span
                className={s.green}
              >всех</span> игровых руд</h2>

              <p className={s.mainText}>Мы изменили генерацию всех игровых ресурсов. Система продуманна так, что каждый
                конкретный ресурс в достаточном количестве есть только в определённых биомах. Некоторые ресурсы,
                например заряженные кристаллы вообще нельзя найди нигде в мире, кроме определённых мест.</p>

              <p className={s.mainText}>Кроме того, у каждой руды продумана высота, на которой он может появиться. Это
                нужно учитывать при поиске ресурсов. Вам будет вечно не хватать руды, если не следовать этой
                механике.</p>
            </div>

            <div className={s.ph + ' ' + s.photo2} />

          </div>

          <div className={s.subBlock}>

            <div className={s.ph + ' ' + s.photo3} />

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}>Совершенно новый <br /><span
                className={s.orange}
              >Industrial Craft</span></h2>

              <p className={s.mainText}>Мы переработали весь Industrial Craft! Абсолютно все предметы и механизмы теперь
                работают на RF энергии. Теперь играть проще и интересней, не нужно думать о переводе энергии или
                совместимости механизмов.</p>

              <p className={s.mainText}>Добавили новые предметы, броню, инструменты. Теперь возможностей гораздо
                больше.</p>

              <p className={s.mainText}>Отдельно продуманный энергооборот. Нет совершенных источников энергии - вам
                придётся попробовать всё!</p>
            </div>

          </div>

          <h1 className={s.bigTitle}>Неповторимая атмосфера и новый контент!</h1>

          <h2 className={s.bigSubTitle}>Играть на Factory всегда интересно и приятно.</h2>

          <div className={s.subBlock}>

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}><span
                className={s.purple}
              >Линейная</span> структура развития <br />и <span
                className={s.purple}
              >связь</span> всех модов</h2>

              <p className={s.mainText}>Все виды брони, оружия, инстурментов и механизмов разделены на уровни и
                создаются последовательно. Играй и узнавай новое!</p>

              <p className={s.mainText}>Абсолютно все виды брони, оружия, механизмов и инструментов имеют линейную
                структуру развития. Так освоиться будет гораздо проще: чтобы сделать более совершенный предмет, всегда
                пригодится старый.</p>

              <p className={s.mainText}>Больше не нужно искать информацию про каждый вид предмета и сравнивать с
                остальными, мы сделали это за вас. Более продвинутый предмет всегда создаётся из менее продвинутого.</p>
            </div>

            <div className={s.ph + ' ' + s.photo4} />

          </div>

          <div className={s.subBlock}>

            <div className={s.ph + ' ' + s.photo5} />

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}><span
                className={s.red}
              >Ядерная</span> энергетика <br />и миллионы <span
                className={s.red}
              >RF</span></h2>

              <p className={s.mainText}>На сервере есть мод NuclearCraft, с помощью которого можно создавать ядерные и
                термоядерные реакторы невероятных масштабов!</p>

              <p className={s.mainText}>Мы переосмыслили все способы получения энергии! Выработка энергии каждого
                генератора, панели или реактора была продуманна и изменена. На Factory нет самого выгодного
                способа получать энергию - в начале игры подойдут одни способы, а при развитии уже совсем другие.</p>

              <p className={s.mainText}>Единая энергия - единый путь!</p>
            </div>

          </div>

          <div className={s.subBlock}>

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}><span
                className={s.yellow}
              >Бесконечные</span> предметы и крафты</h2>

              <p className={s.mainText}>Мы создали для вас десятки крафтов 9х9, 7х7, 5х5, чтобы было к чему стремиться.
                Вы можете создать предметы бесконечного действия!</p>

              <p className={s.mainText}>Миллиарды ресурсов, миллиарды энергии в тик, месяцы интересного и продуманного
                развития. И это далеко не всё, что вас ждёт.</p>

              <p className={s.mainText}>Мы разрабатывали и продумывали Factory больше года. И всё полностью для вас -
                совершенно бесплатно. Приходи и зови друзей - вам понравится!</p>
            </div>

            <div className={s.ph + ' ' + s.photo6} />

          </div>

          <div className={s.subBlock}>

            <div className={s.ph + ' ' + s.photo7} />

            <div className={s.subBlockContent}>
              <h2 className={s.mediumTitle}><span
                className={s.green}
              >Превосходная</span> генерация мира, <br />чтобы <span
                className={s.green}
              >наслаждаться</span></h2>

              <p className={s.mainText}>Генерация на Factory просто превосходная. Любая гора, холм, пещера - это целый
                предмет искусства, где можно построить собственную неповторимую и красивую базу.</p>

              <p className={s.mainText}>Ландшафт помогает вам наслаждаться всей красотой сервера, любой поход за
                ресурсами здесь превращается в целое приключение, в котором вас удивляет каждый новый холм или река.</p>

              <p className={s.mainText}>И такой красоты на Factory - миллиарды блоков. Размер мира на сервере - 20000 на
                20000, а большие приваты помогают создать своё совершенство!</p>
            </div>

          </div>

          <h1 className={s.bigTitle}>И это далеко не всё!</h1>

          <h2 className={s.bigSubTitle}>Factory - уникальный сервер, труд десятков людей, которые были причастны к его
            созданию. Заходи, чтобы увидеть ещё больше нового и интересного. Мы ждём именно тебя!</h2>

          <h2 className={s.smallTitle}>Идеи сервера задумывались ещё в 2019, однако на тот момент было больше
            трудностей, мало опыта и много проблем. Теперь сервер готов и мы рады предоставить его вам! Спасибо за
            участие в создании сервера: <br />Goodbird, Valadina, Snach, _ZeVS_, EpicMineWay</h2>

        </div>

      </div>

    </div>
  )
}