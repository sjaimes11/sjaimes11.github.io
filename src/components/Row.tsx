import type { PropsWithChildren, ReactNode } from 'react'

type RowProps = PropsWithChildren<{
  aside: ReactNode
  heading: ReactNode
  /** Always visible text under the heading. */
  intro?: ReactNode
  /** When set, the children sit behind the heading and open on click. */
  collapsible?: boolean
  defaultOpen?: boolean
}>

/** One ruled row: narrow column for dates or labels, wide column for content. */
export function Row({
  aside,
  heading,
  intro,
  collapsible = false,
  defaultOpen = false,
  children,
}: RowProps) {
  const head = (
    <div className="row__head">
      <div className="row__aside">{aside}</div>
      <div className="row__main">
        <h3>{heading}</h3>
        {intro}
      </div>
    </div>
  )

  if (!collapsible) {
    return (
      <div className="row">
        {head}
        <div className="row__body">{children}</div>
      </div>
    )
  }

  return (
    <details className="row row--collapsible" open={defaultOpen}>
      <summary>{head}</summary>
      <div className="row__body">{children}</div>
    </details>
  )
}
