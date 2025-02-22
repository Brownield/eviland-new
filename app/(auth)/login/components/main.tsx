import s from '@/app/(auth)/login/components/page.module.css'
import { Input } from '@/app/_components/Input'
import { Discord, DownArrow } from '@/app/assets'
import { VkLogoChars } from '@/app/assets/svg/VkLogoChars'
import { Button } from '@/app/_components/Button'
import { useUnit } from 'effector-react/compat'
import { loginQuery } from '@/app/(auth)/login/model'
import { SafeLink } from '@/app/_components/SafeLink'
import { useQueryError } from '@/app/lib/hooks'

interface MainProps {
  email: string,
  password: string,
  setEmail: (val: string) => void,
  setPassword: (val: string) => void,
}

export const MainLogin = ({ email, setEmail, password, setPassword }: MainProps) => {

  const { pending } = useUnit(loginQuery)
  const { isError, message } = useQueryError(loginQuery)

  const openDiscord = () => {
    window.open('https://discord.com/api/oauth2/authorize?client_id=928334185867911278&redirect_uri=https%3A%2F%2Fapi.elician.ru%2Fauth.discord&response_type=code&scope=identify%20email', '_self')
  }

  const openVk = () => {
    window.open('https://oauth.vk.com/authorize?client_id=8042660&redirect_uri=https://api.elician.ru/auth.vk&response_type=code&scope=email', '_self')
  }

  return (
    <>
      <h1>С возвращением!</h1>

      <p className={s.recovery}>Забыли почту или пароль? <SafeLink href="/recovery">Нажмите здесь</SafeLink></p>

      <div className={s.wrapper}>
        <Input
          autoComplete="email"
          disabled={pending}
          error={message}
          type="text"
          name="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          spellCheck={false}
          placeholder="Адрес электронной почты"
        />

        <Input
          autoComplete="current-password"
          disabled={pending}
          error={message}
          type="password"
          name="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          spellCheck={false}
          placeholder="Пароль от аккаунта"
        />

        <p className={s.inc}>Включите режим инкогнито, если не хотите, чтобы ваши данные сохранились в этом
          браузере.</p>

        <div className={s.socialsLogin}>
          <Discord onClick={openDiscord} />
          <VkLogoChars className={s.vkLogo} onClick={openVk} />
        </div>
      </div>

      <div className={s.actions}>
        <Button
          secondary
          href="/register"
        >
          Создать аккаунт
        </Button>

        <Button
          type="submit"
          disabled={!email || !password || isError}
          loading={pending}
          className={s.button}
        >
          Войти <DownArrow />
        </Button>
      </div>
    </>
  )
}