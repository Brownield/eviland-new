import { donateFx } from '@/app/lib/requests/common'
import { clsx } from 'clsx'
import { FaqCard } from './components/FaqCard'
import { GroupsList } from './components/GroupsList'

import { RightsList } from './components/RightsList'
import s from './page.module.css'

export default async function DonatePage({ params }: { params: { mod_pack_name: string } }) {

  const { list, rights, mod_pack_id } = await donateFx(params.mod_pack_name)
  console.log('rights', list, rights, mod_pack_id)

  return (
    <div className={s.overlay}>
      <div className={s.topWrapper}>
        <h1 className={s.title}>Привилегии на {params.mod_pack_name}</h1>
        <p className={s.desc}>Поддержите наш проект, купив привилегию на сервере. Привилегии позволяют открыть
          новые бонусы в игре и на сайте. Средства, вырученные с привилегий, идут на улучшение проекта.</p>
      </div>
      <div className={clsx(s.mainWrapper, s.list)}>
        <div className={s.wrapperDonate}>
          {list.length > 0
            ? <GroupsList mod_pack_id={mod_pack_id} list={list} />
            : <p>К сожалению, тут пока привилегий нет</p>
          }
        </div>

        {rights.length > 0 && <>
          <h2
            style={{ marginTop: '20px', width: '100%', textAlign: 'center' }}
            className={s.titleServer}
          >Права на {params.mod_pack_name}</h2>

          <div><RightsList list={rights} /></div>
        </>}

      </div>

      <div className={s.mainWrapper}>

        <div className={s.faq}>
          <h3>Частые вопросы по привилегиям</h3>

          <FaqCard
            question="Купил Silver, а потом захотел Gold. Можно доплатить?"
            answer="Конечно! Все наследственные привилегии имеют функцию доплаты. Новая сумма будет вычислена исходя из того
              насколько долго у вас есть старая привилегия. Скидка будет в процентном соотношении по прошедшим дням.
              Новая привилегия будет выдана на месяц."
          />

          <FaqCard
            question="Как продлеваются привилегии?"
            answer="Когда до конца срока привилегии останется менее 10 дней, в личном кабинете предложит продлить привилегию. Мы
          предлагаем скидку 10% на продление."
          />

          <FaqCard
            question="Купил не на тот сервер, можно перенести?"
            answer="Нет, привилегии не переносятся между серверами. Пожалуйста, внимательнее следите за тем, на какой сервер вы покупатее
          привилегию, это написано на всех этапах."
          />

          <FaqCard
            question="Купил привилегию и передумал играть, можно вернуть монеты?"
            answer="К сожалению, нет. У нас нет контроля за использованием некоторых прав в привилегии, поэтому мы не можем вернуть монеты за неё.
          Однако, в некоторых обстоятельствах монеты всё же вернут. Например, если сервер закрылся раньше окончания срока вашей привилегии или
          вследствие нашей ошибки вы не смогли воспользоваться купленными правами."
          />

        </div>

      </div>
    </div>
  )
}