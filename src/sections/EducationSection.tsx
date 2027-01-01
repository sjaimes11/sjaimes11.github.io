import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type EducationSectionProps = {
  content: PortfolioContent
}

export function EducationSection({ content }: EducationSectionProps) {
  const { educationSection, education, navigation } = content

  return (
    <section className="section column" id="education">
      <SectionTitle label={navigation.education} title={educationSection.title} />

      {education.map(item => (
        <Row
          key={`${item.degree}-${item.period}`}
          aside={item.period}
          heading={item.degree}
          intro={
            <p className="meta">
              <img className="logo" src={item.iconPath} alt="" />
              {item.institution}
              {item.gpa ? <span>{item.gpa}</span> : null}
            </p>
          }
          collapsible
        >
          {item.summary ? <p>{item.summary}</p> : null}
          <ul>
            {item.details.map(detail => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="meta">
            {item.location}
            {item.duration ? <span>{item.duration}</span> : null}
          </p>
        </Row>
      ))}
    </section>
  )
}
