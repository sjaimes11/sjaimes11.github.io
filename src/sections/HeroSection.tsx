import { useState } from 'react'
import { AsciiAndes } from '../components/AsciiAndes'
import type { PortfolioContent } from '../data/portfolio'

type HeroSectionProps = {
  content: PortfolioContent
  theme: string
}

export function HeroSection({ content, theme }: HeroSectionProps) {
  const { hero, name, role, location } = content
  const [imageError, setImageError] = useState(false)

  return (
    <section className="hero">
      <div className="hero__scene">
        <AsciiAndes theme={theme} />
        <span className="hero__katakana" lang="ja" aria-hidden="true">
          サンティアゴ・ハイメス
        </span>
      </div>

      <div className="column hero__copy">
        <div className="hero__identity">
          <div>
            <h1>{name}</h1>
            <p className="hero__role">
              {role}
              <span>{location}</span>
            </p>
          </div>
          {hero.imagePath && !imageError ? (
            <img
              className="hero__photo"
              src={hero.imagePath}
              alt={hero.imageAlt ?? name}
              width="1021"
              height="1021"
              onError={() => setImageError(true)}
            />
          ) : null}
        </div>

        <p className="hero__lead">{hero.title}</p>
        <p>{hero.intro}</p>

        {hero.highlights?.length ? (
          <ul className="pills">
            {hero.highlights.map(item => (
              <li key={item.label}>
                <img src={item.iconPath} alt="" />
                {item.label}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="hero__actions">
          <a className="button" href={hero.primaryCtaHref}>
            {hero.primaryCtaLabel}
          </a>
          <a className="link" href={hero.secondaryCtaHref}>
            {hero.secondaryCtaLabel}
          </a>
          {hero.tertiaryCtaLabel && hero.tertiaryCtaHref ? (
            <a className="link" href={hero.tertiaryCtaHref} target="_blank" rel="noreferrer">
              {hero.tertiaryCtaLabel}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
