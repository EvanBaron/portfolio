import type { Category } from '@/data/tech'
import type { CSSProperties } from 'react'
import { BADGE_LINKS } from './Badge'
import Illustration from './Illustration'

const PLATE_IMAGES = [
  '/surreal/spiral-monolith.webp',
  '/surreal/glassroom-monolith.webp',
  '/surreal/pool_lanes-monolith.webp',
  '/surreal/moon-monolith.webp',
  '/surreal/fogtrees-monolith.webp',
]

export type CategoryProps = {
  categories: Array<Category>
}

export default function TechCategory({ categories }: CategoryProps) {
  return (
    <div className="plates">
      {categories.map((category, index) => (
        <div
          key={category.title}
          className="plate"
          style={{ '--i': index } as CSSProperties}
        >
          <div className="plate-thumb">
            <img
              src={PLATE_IMAGES[index % PLATE_IMAGES.length]}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <span className="fig">fig. {String.fromCharCode(97 + index)}</span>
          </div>
          <h3 className="plate-title">{category.title}</h3>
          <ul className="plate-list">
            {category.items.map((item) => {
              const href = BADGE_LINKS[item.name]
              const content = (
                <>
                  <Illustration name={item.name} className="plate-icon" />
                  {item.label}
                </>
              )
              return (
                <li key={item.name}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.label} website (opens in a new tab)`}
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
