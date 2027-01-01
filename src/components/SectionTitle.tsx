type SectionTitleProps = {
  label: string
  title?: string
  description?: string
}

export function SectionTitle({ label, title, description }: SectionTitleProps) {
  return (
    <header className="section-title">
      <h2>{label}</h2>
      {title ? <p className="section-title__lead">{title}</p> : null}
      {description ? <p>{description}</p> : null}
    </header>
  )
}
