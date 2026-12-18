import type { Theme } from '@/context/ThemeContext'
import './Badge.css'
import Illustration from './Illustration'

export type BadgeProps = {
  name: string
  label: string
  theme: Theme
}

export const BADGE_LINKS: Record<string, string> = {
  javascript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  typescript: 'https://www.typescriptlang.org/',
  rust: 'https://www.rust-lang.org/',
  c: 'https://en.cppreference.com/w/c',
  python: 'https://www.python.org/',
  react: 'https://react.dev/',
  expo: 'https://expo.dev/',
  sql: 'https://en.wikipedia.org/wiki/SQL',
  postgresql: 'https://www.postgresql.org/',
  supabase: 'https://supabase.com/',
  vulkan: 'https://www.vulkan.org/',
  figma: 'https://www.figma.com/',
  cloudflare: 'https://www.cloudflare.com/',
  stripe: 'https://stripe.com/',
  revenuecat: 'https://www.revenuecat.com/',
  appstore: 'https://appstoreconnect.apple.com/',
  googleplay: 'https://play.google.com/console/',
  googlecloud: 'https://console.cloud.google.com/',
}

export default function Badge({ name, label, theme }: BadgeProps) {
  const href = BADGE_LINKS[name]
  const className = `badge badge-${theme}`
  const content = (
    <>
      <Illustration name={name} className="badge-icon" />
      <span className="badge-text">{label}</span>
    </>
  )

  if (!href) return <div className={className}>{content}</div>

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label={`${label} website (opens in a new tab)`}
    >
      {content}
    </a>
  )
}
