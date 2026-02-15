import { useEffect, useRef, useState } from 'react'

type Options = {
  threshold?: number | number[]
  rootMargin?: string
}

const useInViewport = <T extends Element>({
  threshold = 0.25,
  rootMargin = '0px',
}: Options = {}) => {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold, rootMargin },
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, inView }
}

export default useInViewport
