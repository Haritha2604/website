import Image from 'next/image'
import React from 'react'

interface StatItem {
  icon?: string // URL to an icon image
  statFigure?: string | number
  title?: string
  description?: string
}

interface StatsPanelProps {
  panel?: {
    title?: string
    items?: StatItem[]
  }
}

const sp = {
  section: 'max-w-[1312px] mx-auto',
  title: 'title text-center mb-[24px] tab:mb-[40px] desktop:mb-[60px]',
  grid: 'grid grid-cols-1 tab:grid-cols-2 desktop:grid-cols-3 gap-[24px] tab:gap-[32px] desktop:gap-[40px]',
  card: 'rounded-2xl border border-gray-200 p-[24px] tab:p-[28px] desktop:p-[32px] flex flex-col items-start',
  iconWrap: 'w-[32px] h-[32px] mb-[4px]',
  stat: 'text-[30px] leading-[1] font-semibold text-dark_blue mt-[8px] mb-[12px]  ',
  itemTitle: 'title_small_semibold mb-[20px]',
  itemDesc: 'main_text_big_regular',
}

export default function StatsPanel({ panel }: StatsPanelProps) {
  if (!panel || !panel.items || panel.items.length === 0) return null
  const { title, items } = panel

  return (
    <section className={sp.section}>
      {title && <h2 className={sp.title}>{title}</h2>}
      <div className={sp.grid}>
        {items.map((item, idx) => (
          <div key={idx} className={sp.card}>
            {item.icon && (
              <div className={sp.iconWrap}>
                <Image src={item.icon} alt={item.title || 'Icon'} width={32} height={32} />
              </div>
            )}
            {item.statFigure && <div className={sp.stat}>{item.statFigure}</div>}
            {item.title && <p className={sp.itemTitle}>{item.title}</p>}
            {item.description && <p className={sp.itemDesc}>{item.description}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
