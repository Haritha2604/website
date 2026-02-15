import useRandomId from 'hooks/randomId'
import Image from 'next/image'
import React, { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react'
interface AccordionProps {
  children: ReactNode
  defaultActiveIndex?: number | null
}

interface AccordionContextType {
  activeIndex: number | null
  lastIndex: number
  toggle: (index: number | null) => void
}

const AccordionContext = createContext<AccordionContextType>({
  activeIndex: null,
  lastIndex: 0,
  toggle: () => {},
})

function Accordion({ children, defaultActiveIndex = null }: AccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(defaultActiveIndex)
  let lastIndex = React.Children.count(children) - 1
  const toggle = (index: number | null) => setActiveIndex(activeIndex === index ? null : index)

  const enhancedChildren = React.Children.map(children, (child, index) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, {
        index,
      } as any)
    }
    return null
  })

  return (
    <div id="accordionGroup" className="flex flex-col">
      <AccordionContext.Provider value={{ activeIndex, toggle, lastIndex }}>
        {enhancedChildren}
      </AccordionContext.Provider>
    </div>
  )
}

interface ItemProps {
  title: string
  index?: number | null
  children: ReactNode
  style: string
}

function Item({ title, index = null, children, style }: ItemProps) {
  const { activeIndex, toggle, lastIndex } = useContext(AccordionContext)
  const isOpen = activeIndex === index
  const randomId = useRandomId()
  const contentRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const [maxHeight, setMaxHeight] = useState<number | null>(0)

  useEffect(() => {
    if (!contentRef.current) return

    let timer: number | null = null

    if (isOpen) {
      setMaxHeight(contentRef.current.scrollHeight)
      timer = window.setTimeout(() => setMaxHeight(null), 320)
    } else {
      setMaxHeight(contentRef.current.scrollHeight)
      rafRef.current = window.requestAnimationFrame(() => {
        setMaxHeight(0)
      })
    }

    return () => {
      if (timer) window.clearTimeout(timer)
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [children, isOpen])

  return (
    <div className={`${style} ${lastIndex === index && 'bg-b-0'}`}>
      <h2>
        <button
          type="button"
          aria-expanded={isOpen ? 'true' : 'false'}
          aria-controls={randomId}
          id={'accordion' + randomId}
          className="flex w-full items-center text-left"
          onClick={() => toggle(index)}
        >
          <span className="max-tab:mobile_Text_Semibold max-desktop:tab_main_text_big_semibold mobile_TitleMedium_Semibold flex-grow">
            {title}
          </span>

          <span
            className={`ml-[20px] inline-block min-h-[30px] min-w-[30px] transition-transform ${isOpen ? 'rotate-0' : 'rotate-[180deg]'}`}
          >
            <Image src={'/icons/chevron_up.svg'} alt="" width={30} height={30} />
          </span>
        </button>
      </h2>
      <div
        className="overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-out"
        id={randomId}
        aria-labelledby={'accordion' + randomId}
        aria-hidden={isOpen ? 'false' : 'true'}
        style={{
          maxHeight: maxHeight === null ? undefined : `${maxHeight}px`,
          opacity: isOpen ? 1 : 0,
          transform: `translateY(${isOpen ? '0' : '-4px'})`,
        }}
      >
        <div ref={contentRef} className="mt-[16px] desktop:mt-[45px]">
          {children}
        </div>
      </div>
    </div>
  )
}

export { Accordion, Item }
