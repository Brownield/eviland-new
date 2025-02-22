'use client'

import s from './page.module.css'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { $common } from '@/app/model'
import { clsx } from 'clsx'
import { privacyQuery, privacyUpdateQuery } from '@/app/(common)/account/settings/privacy/model'
import { useEffect, useState } from 'react'
import { diff_objects } from '@/app/lib/misc/diff_objects'
import { PrivacySection } from '@/app/(common)/account/settings/privacy/components/PrivacySection'
import { Select } from '@/app/_components/Select'
import { useLoad, useQueryError } from '@/app/lib/hooks'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'

export default function PrivacyPage() {

  useLoad(privacyQuery)

  const { data } = useUnit(privacyQuery)
  const { isError, message } = useQueryError(privacyQuery)

  const [ values, setValues ] = useState<any>({})

  useEffect(() => {
    if (data) setValues(data)
  }, [ data ])

  const { session } = useUnit($common)

  return (
    data && <AnimatedDiv>
      <h3>Настройки приватности</h3>
      <p className={s.desc}>Вы можете выбрать, как хотите отображать свои личные данные. Настройки применяются ко всем
        местам отображения ваших данных. Все профили на сайте, в Discord или VK будут учитывать ваши настройки.</p>
      <div>
        <PrivacySection
          placeholder={'Кто видит дату моего рождения:'}
        >
          <Select
            value={values.birth}
            onChange={val => setValues({ ...values, birth: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        {values.birth !== 0 && (
          <PrivacySection
            placeholder={'Формат отображения даты рождения:'}
          >
            <Select
              value={values.birth_type}
              onChange={val => setValues({ ...values, birth_type: val })}
              options={[
                {
                  name: 'Только день и месяц',
                  value: 0
                },
                {
                  name: 'Полностью',
                  value: 1
                }
              ]}
            />
          </PrivacySection>
        )}
        <PrivacySection
          placeholder={'Кто видит моё настоящее имя: '}
        >
          <Select
            value={values.name}
            onChange={val => setValues({ ...values, name: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит ссылку на мою страницу VK: '}
        >
          <Select
            value={values.vk}
            onChange={val => setValues({ ...values, vk: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит мой тег Discord: '}
        >
          <Select
            value={values.discord}
            onChange={val => setValues({ ...values, discord: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит количество моих монет: '}
        >
          <Select
            value={values.money}
            onChange={val => setValues({ ...values, money: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит мой регион: '}
        >
          <Select
            value={values.region}
            onChange={val => setValues({ ...values, region: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит список моих друзей: '}
        >
          <Select
            value={values.friends}
            onChange={val => setValues({ ...values, friends: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Друзья и их друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>
        <PrivacySection
          placeholder={'Кто видит блок моих фотографий: '}
        >
          <Select
            value={values.photo}
            onChange={val => setValues({ ...values, photo: val })}
            options={[
              {
                name: 'Только я',
                value: 0
              },
              {
                name: 'Только друзья',
                value: 1
              },
              {
                name: 'Все игроки',
                value: 2
              }
            ]}
          />
        </PrivacySection>

        {session.access.can_hide_online && <PrivacySection
          placeholder={'Когда следует отображать меня в списке онлайн-игроков: '}
        >
          <Select
            value={values.online}
            onChange={val => setValues({ ...values, online: val })}
            options={[
              {
                name: 'Всегда',
                value: 0
              },
              {
                name: 'До первого сообщения в чат',
                value: 1
              },
              {
                name: 'Никогда',
                value: 2
              }
            ]}
          />
        </PrivacySection>}

        {JSON.stringify(values) !== JSON.stringify(data) ? (
          <div>
            <Button
              onClick={() => privacyUpdateQuery.start(diff_objects(data, values))}
              className={s.button}
              type="submit"
            >
              Сохранить
            </Button>
            <Button
              secondary
              errored
              onClick={() => setValues(data)}
              className={clsx(s.button, s.declare)}
            >
              Отменить
            </Button>
          </div>
        ) : null}
        {isError && <p className={s.error}>{message}</p>}
      </div>
    </AnimatedDiv>
  )
}