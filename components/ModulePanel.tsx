import { Wysiwyg } from 'components'
import Image from 'next/image'
import { useState } from 'react'
import usePageType from '@/hooks/usePageType'

const styles = {
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold text-center',
  description: 'mobile_text_regular desktop:main_text_big_medium mt-[20px] text-center',
  groupContainer: 'flex justify-between items-start gap-[24px] desktop:gap-[40px] laptop:flex-row',
  groupText: 'w-full laptop:w-[60%] ',
  groupImage: 'w-full laptop:w-[40%]  desktop:h-[250px] desktop:min-h-[250px] h-auto  ',
  groupTitle: 'flex items-center  title_small_semibold',
  summary: '',
  contentCollapsed: 'relative max-h-[140px] overflow-hidden',
  contentExpanded: 'relative',
  fadeOverlay:
    'absolute bottom-0 left-0 right-0 h-[40px] bg-gradient-to-b from-transparent to-white',
  showMoreBtn: 'flex items-center mt-2 text-primary font-medium cursor-pointer',
}

interface ModulesPanelProps {
  modulesPanel: {
    title: string
    description: string
    modules: Array<{
      title: string
      content: any
      image?: string
      alt?: string
    }>
  }
}

/** Extract best-effort plain text from common WYSIWYG shapes (HTML string, block arrays, objects) */
const getPlainText = (content: any): string => {
  if (!content) return ''
  if (typeof content === 'string') {
    // strip HTML tags if present
    return content.replace(/<[^>]+>/g, ' ')
  }
  if (Array.isArray(content)) {
    return content.map(getPlainText).join(' ')
  }
  if (typeof content === 'object') {
    // common rich-text shapes: { children: [{ text: '...' }, ...] } or { text: '...' }
    if (Array.isArray((content as any).children)) {
      return (content as any).children.map((c: any) => getPlainText(c.text ?? c)).join(' ')
    }
    if ('text' in content) return String((content as any).text ?? '')
    // fallback: walk values
    return Object.values(content).map(getPlainText).join(' ')
  }
  return String(content)
}

const ModulesPanel: React.FC<ModulesPanelProps> = ({ modulesPanel }) => {
  const { isManagedServices, isConsulting } = usePageType()
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  if (!modulesPanel) return null
  return (
    <div>
      <h2 className={styles.title}>{modulesPanel.title}</h2>
      <p className={styles.description}>{modulesPanel.description}</p>

      {modulesPanel.modules.map((item, index) => {
        const text = getPlainText(item.content).trim()
        const isLong = text.length > 430

        const image = item?.image ? (
          <div className={styles.groupImage}>
            <Image
              src={item.image}
              width={400}
              height={200}
              sizes="100vw"
              alt={item.alt || 'Module Image'}
              className="h-auto w-full rounded-[10px] object-cover desktop:h-[249px] desktop:w-[411px]"
            />
          </div>
        ) : null

        const isCollapsed = isLong && !expanded[index]

        return (
          <div key={index} id={`module-${index}`} className="scroll-mt-[100px] pt-[80px]">
            <div
              className={`${styles.groupContainer} ${
                index % 2 === 1 ? 'flex-col' : 'flex-col-reverse'
              }`}
            >
              {index % 2 === 1 ? image : null}

              <div className={styles.groupText}>
                <h5 className={styles.groupTitle}>{item.title}</h5>

                <div className={styles.summary}>
                  <div className={isCollapsed ? styles.contentCollapsed : styles.contentExpanded}>
                    <Wysiwyg content={item.content as any} />

                    {/* Fade overlay ONLY if text is long and content is collapsed */}
                    {isCollapsed && <div className={styles.fadeOverlay} />}
                  </div>

                  {/* Show/Hide arrow button ONLY if text is long */}
                  {isLong && (
                    <button
                      type="button"
                      aria-expanded={!!expanded[index]}
                      onClick={() =>
                        setExpanded((prev) => ({
                          ...prev,
                          [index]: !prev[index],
                        }))
                      }
                      className={styles.showMoreBtn}
                    >
                      <span
                        className={`mt-[30px] inline-block transition-transform ${
                          expanded[index] ? 'rotate-0' : 'rotate-[180deg]'
                        }`}
                      >
                        <Image
                          src="/icons/chevron_up.svg"
                          alt="toggle content"
                          width={26}
                          height={13}
                        />
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {index % 2 === 0 ? image : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ModulesPanel
