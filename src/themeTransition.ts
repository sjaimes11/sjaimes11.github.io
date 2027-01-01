import { flushSync } from 'react-dom'

const DURATION_MS = 400

/**
 * Changes the theme with a circle that starts at the clicked point. The light
 * page grows out of it, or shrinks back into it when going dark.
 * Browsers without view transitions, and reduced motion, switch at once.
 */
export function changeThemeFrom(
  origin: { x: number; y: number },
  toDark: boolean,
  applyTheme: () => void,
) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reducedMotion) {
    applyTheme()
    return
  }

  const { x, y } = origin
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )
  const reveal = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]

  const transition = document.startViewTransition(() => flushSync(applyTheme))
  transition.ready
    .then(() => {
      const animation = document.documentElement.animate(
        { clipPath: toDark ? [...reveal].reverse() : reveal },
        {
          duration: DURATION_MS,
          easing: 'ease-out',
          fill: 'forwards',
          pseudoElement: toDark ? '::view-transition-old(root)' : '::view-transition-new(root)',
        },
      )
      // A filled animation would also clip the page in the next theme change.
      return transition.finished.finally(() => animation.cancel())
    })
    // The browser skips the animation when the tab is hidden or on a second click.
    .catch(() => undefined)
}
