import s from './ServerCardTooltip.module.css'
import { API_URL } from '@/app/lib/config'

export const ServerCardTooltip = ({ st }: { st: any }) => {
  return (
    <div>
      <div
        className={s.image}
        style={{ backgroundImage: 'url(' + API_URL + 'picture.view?h=150&is_webp=true&webp_quality=70&hash=' + st.image_hash + ')' }}
      >
        <div className={s.blurOut} />
        <div className={s.info}>
          <h4 className={s.slog}>{st.slog}</h4>
          <p>{st.name}</p>
        </div>
      </div>
      <div className={s.wrapper}>
        <h3>{st.name}</h3>
        <p>{st.description}</p>
      </div>
    </div>
  )
}