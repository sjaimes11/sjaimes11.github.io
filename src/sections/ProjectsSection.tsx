import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type ProjectsSectionProps = {
  content: PortfolioContent
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const { projectsSection, projects, navigation } = content

  return (
    <section className="section column" id="projects">
      <SectionTitle
        label={navigation.projects}
        title={projectsSection.title}
        description={projectsSection.description}
      />

      {projects.map((project, index) => (
        <Row
          key={project.title}
          aside={project.year}
          heading={project.title}
          intro={
            <>
              <p className="meta">{project.category}</p>
              <p>{project.description}</p>
            </>
          }
          collapsible
          defaultOpen={index === 0}
        >
          <ul>
            {project.outcomes.map(outcome => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
          <ul className="pills">
            {project.stack.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.href ? (
            <a className="link" href={project.href} target="_blank" rel="noreferrer">
              {project.linkLabel ?? projectsSection.openProjectLabel}
            </a>
          ) : null}
        </Row>
      ))}
    </section>
  )
}
