import { Row } from '../components/Row'
import { SectionTitle } from '../components/SectionTitle'
import type { PortfolioContent } from '../data/portfolio'

type SkillsSectionProps = {
  content: PortfolioContent
}

export function SkillsSection({ content }: SkillsSectionProps) {
  const { skillsSection, skillGroups, navigation } = content
  const skillLists = [
    { label: skillsSection.hardSkillsLabel, items: content.hardSkills ?? [] },
    { label: skillsSection.softSkillsLabel, items: content.softSkills ?? [] },
  ]

  return (
    <section className="section column" id="skills">
      <SectionTitle
        label={navigation.stack}
        title={skillsSection.title}
        description={skillsSection.description}
      />

      {skillGroups.map(group => (
        <Row
          key={group.id}
          aside={group.title}
          heading={group.items.join(', ')}
          intro={<p>{group.summary}</p>}
          collapsible={Boolean(group.details?.length)}
        >
          {group.details?.length ? (
            <dl className="definitions">
              {group.details.map(skill => (
                <div key={skill.name}>
                  <dt>
                    {skill.name}
                    {skill.since ? <small>{skill.since}</small> : null}
                  </dt>
                  <dd>{skill.summary}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Row>
      ))}

      {(content.languageSkillsDetailed ?? []).length ? (
        <div className="subsection">
          <h3>{skillsSection.languageSkillsLabel}</h3>
          <dl className="facts">
            {content.languageSkillsDetailed?.map(language => (
              <div key={language.name}>
                <dt>{language.name}</dt>
                <dd>
                  {language.level}
                  <small>{language.note}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div className="subsection subsection--split">
        {skillLists.map(list =>
          list.items.length ? (
            <div key={list.label}>
              <h3>{list.label}</h3>
              <ul>
                {list.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </div>
    </section>
  )
}
