import { useEffect } from 'react'

export default function Header({
  title,
  marginTop,
  marginBottom,
}: {
  title: string
  marginTop?: string
  marginBottom?: string
}) {
  useEffect(() => {}, [marginTop, marginBottom])
  const headerClass = `max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title ${marginTop ? `mt-[${marginTop}]` : ''} ${
    marginBottom ? `mb-[32px] desktop:mb-[${marginBottom}]` : 'mb-[32px]'
  }`

  return <h1 className={headerClass}>{title}</h1>
}
