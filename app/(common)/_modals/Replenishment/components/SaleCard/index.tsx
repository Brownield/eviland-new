import { clsx } from 'clsx'
import s from './SaleCard.module.css'

interface SaleCardProps {
  id: number
  primary: boolean
  expires: string
  name: string
  title: string
  desc: string
  color: string
}

export const SaleCard = ({ st, setSale }: {
  st: SaleCardProps
  setSale: (id: number) => void
}) => {
  return (
    <div
      onClick={() => !st.primary && setSale(st.id)}
      className={clsx(s.card, st.primary && s.active)}
    >
      <div>
        <h3 className={s.name}>{st.title}</h3>
        <p className={s.descSale}>{st.desc}</p>
        {st.expires ? <p className={s.expires}>{st.expires}</p> : null}
      </div>
      <p className={s.sale} style={{ backgroundColor: st.color }}>-{st.name}</p>
    </div>
  )
}