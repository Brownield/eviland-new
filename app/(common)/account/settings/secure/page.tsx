'use client'

import s from './page.module.css'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react'
import { openTotpEnableModal } from '@/app/(common)/_modals/TotpEnable/model'
import { changeMaxFailedLoginsQuery, changeVkCodes, secureQuery } from '@/app/(common)/account/settings/secure/model'
import { openTotpRecoveryModal } from '@/app/(common)/_modals/TotpRecovery/model'
import { openTotpDisableModal } from '@/app/(common)/_modals/TotpDisable/model'
import { Select } from '@/app/_components/Select'
import { CheckBox } from '@/app/_components/CheckBox'
import { openChangePasswordModal } from '@/app/(common)/_modals/ChangePassword/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { useLoad } from '@/app/lib/hooks'

export default function SecurePage() {

  useLoad(secureQuery)

  const openTotpEnable = useUnit(openTotpEnableModal)
  const openTotpDisable = useUnit(openTotpDisableModal)
  const openTotpRecovery = useUnit(openTotpRecoveryModal)
  const openChangePassword = useUnit(openChangePasswordModal)

  const { data } = useUnit(secureQuery)

  return (
    data && <AnimatedDiv>
      <h3 className={s.title}>Двухфакторная аутентификация</h3>
      <p className={s.desc}>Вы можете защитить свой аккаунт, включив двухфакторную аутентификацию. Для входа в аккаунт
        будет необходимо ввести код из приложения аутентификатора.</p>

      {!data.totp?.enabled ? (
        <Button
          onClick={openTotpEnable}
          style={{ marginTop: '15px' }}
        >
          Включить 2FA
        </Button>
      ) : (
        <div className={s.actions}>
          <Button
            onClick={openTotpRecovery}
            style={{ marginTop: '15px' }}
          >
            Резервные коды
          </Button>

          <Button
            onClick={openTotpDisable}
            errored={true}
            secondary={true}
            style={{ marginTop: '15px' }}
          >
            Отключить 2FA
          </Button>
        </div>
      )}

      <h3 className={s.title} style={{ marginTop: '15px' }}>Интегрирование</h3>
      <p className={s.desc}>Мы можем отправлять вам 2FA коды в личные сообщения ВКонтакте, когда кто-либо входит в
        аккаунт. Страница должна быть привязана к аккаунту</p>

      <CheckBox
        value={data?.vk_totp}
        placeholder="Коды ВКонтакте"
        onChange={() => changeVkCodes.start(!data?.vk_totp)}
      />

      <h3 className={s.title} style={{ marginTop: '15px' }}>Ограничение попыток входа</h3>
      <p className={s.desc}>Вы можете указать, сколько неудачных попыток допускается при входе. Когда попыток входа
        больше этого значения, мы автоматически заморозим ваш аккаунт. Восстановить аккаунт не сложно, понадобится лишь
        повторное подтверждение почты.</p>

      <div className={s.tryLogins}>
        <p>Допускать <Select
          style={{ display: 'inline-block', width: '250px', margin: '0 5px' }}
          options={[
            { name: '3 попытки', value: 3 },
            { name: '5 попыток', value: 5 },
            { name: '10 попыток', value: 10 },
            { name: '15 попыток', value: 15 },
            { name: 'Неограниченные попытки', value: -1 }
          ]}
          value={data?.limit_fail_logins}
          onChange={val => changeMaxFailedLoginsQuery.start(val)}
        /> входа.</p>
      </div>

      <h3 className={s.title} style={{ marginTop: '15px' }}>Пароль</h3>
      <p className={s.desc}>Вы можете изменить свой пароль. Мы рекомендуем менять пароль не реже раза в пол года и не
        использовать одинаковые пароли.</p>

      <p style={{ marginTop: '10px' }}>Последнее изменение: {data?.password?.last_change}</p>

      <Button
        onClick={openChangePassword}
        style={{ marginTop: '15px' }}
      >
        Изменить пароль
      </Button>

    </AnimatedDiv>
  )
}