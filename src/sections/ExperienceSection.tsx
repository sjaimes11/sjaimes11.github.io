import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type ExperienceSectionProps = {
  content: PortfolioContent
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  const { experienceSection, experience, navigation } = content

  return (
    <section className="section column" id="experience">
      <SectionTitle label={navigation.experience} title={experienceSection.title} />

      {experience.map(item => (
        <Row
          key={`${item.organization}-${item.role}`}
          aside={item.period}
          heading={item.role}
          intro={
            <p className="meta">
              {item.organization}
              <span>{item.location}</span>
            </p>
          }
        >
          <ul>
            {item.bullets.map(bullet => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </Row>
      ))}
    </section>
  )
}
