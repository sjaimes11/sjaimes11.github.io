import { useEffect, useLayoutEffect, useState, type MouseEvent } from 'react'
import {
  defaultLocale,
  localeOptions,
  portfolioContentByLocale,
  type Locale,
} from './data/portfolio'
import { AboutSection } from './sections/AboutSection'
import { CertificationsSection } from './sections/CertificationsSection'
import { ContactSection } from './sections/ContactSection'
import { EducationSection } from './sections/EducationSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { FocusSection } from './sections/FocusSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { KamonMark } from './components/KamonMark'
import { changeThemeFrom } from './themeTransition'

type ThemeMode = 'dark' | 'light'

const SECTION_IDS = [
  'about',
  'focus',
  'experience',
  'projects',
  'skills',
  'education',
  'certifications',
  'contact',
] as const

type SectionId = (typeof SECTION_IDS)[number]

/** The section that crosses the upper third of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState<SectionId | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const id = entry.target.id as SectionId
          if (entry.isIntersecting) {
            setCurrent(id)
          } else {
            setCurrent(previous => (previous === id ? null : previous))
          }
        })
      },
      { rootMargin: '-33% 0px -66% 0px' },
    )

    SECTION_IDS.forEach(id => {
      const section = document.getElementById(id)
      if (section) {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [])

  return current
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(defaultLocale)
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const currentSection = useCurrentSection()
  const content = portfolioContentByLocale[locale]
  const { navigation, controls } = content
  const year = new Date().getFullYear()
  const labels: Record<SectionId, string> = {
    about: navigation.about,
    focus: navigation.strengths,
    experience: navigation.experience,
    projects: navigation.projects,
    skills: navigation.stack,
    education: navigation.education,
    certifications: navigation.certifications,
    contact: navigation.contact,
  }

  // Layout effects run before the canvas effect, which reads the theme colors.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useLayoutEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    const bounds = event.currentTarget.getBoundingClientRect()
    // Keyboard clicks carry no pointer position, so they start at the button.
    const origin =
      event.detail === 0
        ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
        : { x: event.clientX, y: event.clientY }
    changeThemeFrom(origin, next === 'dark', () => setTheme(next))
  }

  return (
    <div className="shell">
      <div className="frame" aria-hidden="true" />

      <header className={`rail ${menuOpen ? 'is-open' : ''}`}>
        <div className="rail__bar">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
            <KamonMark className="brand__kamon" />
            <span>{content.name}</span>
          </a>
          <button
            className="rail__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="rail-panel"
            onClick={() => setMenuOpen(open => !open)}
          >
            {controls.menu}
          </button>
        </div>

        <div className="rail__panel" id="rail-panel">
          <nav className="nav" aria-label={controls.menu}>
            {SECTION_IDS.map(id => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={currentSection === id ? 'true' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {labels[id]}
              </a>
            ))}
          </nav>

          <div className="controls">
            <div className="controls__languages" role="group" aria-label={controls.language}>
              {localeOptions.map(option => (
                <button
                  key={option.code}
                  type="button"
                  lang={option.code}
                  aria-pressed={option.code === locale}
                  onClick={() => setLocale(option.code)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={toggleTheme}>
              {theme === 'dark' ? controls.themeLight : controls.themeDark}
            </button>
          </div>
        </div>
      </header>

      <div className="page">
        <main id="top">
          <HeroSection content={content} theme={theme} />
          <AboutSection content={content} />
          <FocusSection content={content} />
          <ExperienceSection content={content} />
          <ProjectsSection content={content} />
          <SkillsSection content={content} />
          <EducationSection content={content} />
          <CertificationsSection content={content} />
          <ContactSection content={content} locale={locale} />
        </main>

        <footer className="column footer">
          <p>
            © {year} {content.name}. {content.footer}
          </p>
        </footer>
      </div>
    </div>
  )
}
