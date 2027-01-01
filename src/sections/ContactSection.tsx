import { useEffect, useState } from 'react'
import { BrandLogo } from '../components/BrandLogos'
import { SectionTitle } from '../components/SectionTitle'
import type { Locale, PortfolioContent } from '../data/portfolio'

type ContactSectionProps = {
  content: PortfolioContent
  locale: Locale
}

/** Current time in Bogota, so visitors know when to expect an answer. */
function useBogotaTime(locale: Locale) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Bogota',
  }).format(now)
}

export function ContactSection({ content, locale }: ContactSectionProps) {
  const { contact, navigation, location } = content
  const time = useBogotaTime(locale)
  const quotedEmail = `"${contact.primaryEmail}"`
  const [before, after] = contact.terminalCommand.split(quotedEmail)
  const links = contact.socialLinks.filter(link => !link.href.startsWith('#'))

  return (
    <section className="section column" id="contact">
      <SectionTitle label={navigation.contact} />

      <div className="console">
        <div className="console__terminal">
          <p className="console__bar">{contact.terminalTitle}</p>
          <pre>
            <code>
              {before}
              {'\n  '}
              <span>{quotedEmail}</span>
              {'\n'}
              {after}
            </code>
          </pre>
          <a className="button" href={`mailto:${contact.primaryEmail}`}>
            {contact.terminalButton}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="console__status">
          <p className="console__bar">{contact.statusTitle}</p>
          <p className="console__availability">{contact.availability}</p>
          <p>{contact.availabilityNote}</p>
          <p className="console__clock">
            <strong>{time}</strong>
            {location}
          </p>
        </div>

        <ul className="console__links">
          {links.map(link => {
            const isMail = link.href.startsWith('mailto:')

            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                >
                  <BrandLogo name={link.label} />
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
