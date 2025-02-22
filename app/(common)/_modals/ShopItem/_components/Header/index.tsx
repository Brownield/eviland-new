import s from './Header.module.css'
import { API_URL } from '@/app/lib/config'

interface HeaderProps {
  name?: string
  id?: number
}

export const Header = ({ name, id }: HeaderProps) => {
  return (
    <div className={s.icon}>
      <div className={s.image}>
        <img
          title={'Картинка товара' + name}
          alt={name}
          src={API_URL + 'shop.image?id=' + id}
        />
      </div>
    </div>
  )
}