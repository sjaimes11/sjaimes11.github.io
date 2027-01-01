import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type CertificationsSectionProps = {
  content: PortfolioContent
}

export function CertificationsSection({ content }: CertificationsSectionProps) {
  const { certificationsSection, certifications, navigation } = content

  return (
    <section className="section column" id="certifications">
      <SectionTitle label={navigation.certifications} title={certificationsSection.title} />

      {certifications.map(certification => (
        <Row
          key={`${certification.provider}-${certification.title}`}
          aside={
            <span className="provider">
              <img className="logo" src={certification.iconPath} alt="" />
              {certification.provider}
            </span>
          }
          heading={certification.title}
          collapsible
        >
          <p>{certification.summary}</p>
        </Row>
      ))}
    </section>
  )
}
