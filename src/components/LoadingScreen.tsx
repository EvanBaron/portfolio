import { useEffect, useState } from 'react'
import '../styles/loading.css'

type Phase = 'waiting' | 'opening' | 'leaving' | 'done'

const OPEN_MS = 900
const LEAVE_MS = 800

export default function LoadingScreen() {
  const [phase, setPhase] = useState<Phase>('waiting')

  useEffect(() => {
    const timers: Array<ReturnType<typeof setTimeout>> = []
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const handleLoad = () => {
      const openAt = reduced ? 0 : 300
      const leaveAt = reduced ? 200 : openAt + OPEN_MS
      timers.push(setTimeout(() => setPhase('opening'), openAt))
      timers.push(
        setTimeout(() => {
          setPhase('leaving')
          document.documentElement.dataset.loaded = 'true'
        }, leaveAt),
      )
      timers.push(setTimeout(() => setPhase('done'), leaveAt + LEAVE_MS))
    }

    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
    }

    return () => {
      window.removeEventListener('load', handleLoad)
      timers.forEach(clearTimeout)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={`loading-screen is-${phase}`}
      role="status"
      aria-label="Loading the portfolio"
    >
      <div className="loader-door">
        <img
          className="loader-sky"
          src="/surreal/cloud_single-nomad.webp"
          alt=""
        />
        <img
          className="loader-leaf"
          src="/surreal/door-leaf-monolith.webp"
          alt=""
        />
        <div className="loader-light" aria-hidden="true" />
        <img
          className="loader-casing"
          src="/surreal/door-casing-monolith.webp"
          alt=""
        />
      </div>
    </div>
  )
}
