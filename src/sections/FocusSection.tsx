import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type FocusSectionProps = {
  content: PortfolioContent
}

export function FocusSection({ content }: FocusSectionProps) {
  const { focusSection, focusAreas, navigation } = content

  return (
    <section className="section column" id="focus">
      <SectionTitle
        label={navigation.strengths}
        title={focusSection.title}
        description={focusSection.description}
      />

      {focusAreas.map(area => (
        <Row
          key={area.title}
          aside={area.label}
          heading={area.title}
          intro={<p>{area.description}</p>}
          collapsible
        >
          <ul>
            {area.bullets.map(bullet => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </Row>
      ))}
    </section>
  )
}
