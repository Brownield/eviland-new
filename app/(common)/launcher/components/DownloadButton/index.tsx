'use client'

import s from './DownloadButton.module.css'
import { Tip } from '@/app/_components/Tip'
import { Download } from '@/app/assets'

interface Point {
  href: string,
  ext: string,
  platform: string,
}

export const DownloadButton = ({ points }: { points: Point[] }) => {
  return (
    <div className={s.wrapper}>
      <a
        href={points[0].href} download
        target="_Blank" rel="noopener noreferrer"
        className={s.download}
      ><Download /> Скачать</a>

      <Tip
        tooltipClassName={s.tip}
        content={(
          <div className={s.moreExtensions}>
            {points.map((point: Point) => (
              <div key={point.href}>
                <a href={point.href} download target="_Blank" rel="noopener noreferrer" className={s.downloadExt}>
                  {point.platform} ({point.ext})
                </a>
              </div>
            ))}
          </div>
        )}
        config={{ placement: 'bottom' }}
      >
        {ref => (
          <div ref={ref} className={s.extension}>
            {points[0].ext}
          </div>
        )}
      </Tip>
    </div>
  )
}