import { useEffect, useRef } from 'react'
import type { Theme } from '../context/ThemeContext'
import { useTheme } from '../context/ThemeContext'

export function useSectionTheme(themeName: Theme) {
  const { setTheme } = useTheme()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTheme(themeName)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [themeName, setTheme])

  return ref
}
