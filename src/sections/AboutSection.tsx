import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type AboutSectionProps = {
  content: PortfolioContent
}

export function AboutSection({ content }: AboutSectionProps) {
  const { about, navigation, profileFacts } = content
  const facts = [
    ...profileFacts,
    ...about.metrics.map(metric => ({ label: metric.label, value: metric.value })),
  ]

  return (
    <section className="section column" id="about">
      <SectionTitle label={navigation.about} title={about.title} />

      <div className="prose">
        {about.paragraphs.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <dl className="facts">
        {facts.map(fact => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
