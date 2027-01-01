import type { SVGProps } from 'react'

type KamonMarkProps = SVGProps<SVGSVGElement>

/**
 * Mitsu-yama (三つ山): personal kamon with three Andean peaks, a sun and water.
 * Paints in currentColor. The gaps are cut with a mask, so the mark works on
 * any background and in both themes. Keep in sync with public/kamon.svg.
 */
export function KamonMark(props: KamonMarkProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <clipPath id="kamon-yama-clip">
          <circle cx="100" cy="100" r="78" />
        </clipPath>
        <mask id="kamon-yama-mask">
          <g clipPath="url(#kamon-yama-clip)">
            <circle cx="100" cy="42" r="14" fill="#fff" />
            <path d="M60 98 L86 140 L34 140 Z" fill="#fff" />
            <path d="M140 98 L166 140 L114 140 Z" fill="#fff" />
            <path
              d="M100 60 L144 140 L56 140 Z"
              fill="#fff"
              stroke="#000"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <polyline
              points="86,88 93,82 100,89 107,82 114,88"
              fill="none"
              stroke="#000"
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <rect x="0" y="150" width="200" height="8" fill="#fff" />
            <rect x="0" y="166" width="200" height="5" fill="#fff" />
          </g>
        </mask>
      </defs>
      <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="9" />
      <rect width="200" height="200" fill="currentColor" mask="url(#kamon-yama-mask)" />
    </svg>
  )
}
