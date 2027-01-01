import { useEffect, useRef } from 'react'

const FONT = '11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const ROW_HEIGHT = 12
const FRAME_MS = 1000 / 20
const RISE_MS = 1400
const RAMP = '.:-=+*#%@'
const LEVELS = [0.16, 0.32, 0.55, 0.9]
const SCRAMBLE_RADIUS = 70

/**
 * Three peaks of the kamon. Distances are in scene units: the canvas height, or
 * less on narrow screens so the side peaks and the sun stay in view.
 */
const PEAKS = [
  { x: -0.66, height: 0.38, slope: 0.72 },
  { x: 0.68, height: 0.34, slope: 0.68 },
  { x: 0, height: 0.56, slope: 0.86 },
]
/** Fraction of the canvas height. */
const HORIZON = 0.76
const SUN = { x: 0.44, elevation: 0.56, radius: 0.125 }
const MAX_UNIT_PER_WIDTH = 0.66

function noise(a: number, b: number) {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return value - Math.floor(value)
}

/** Distant range that runs along the whole width. */
function rangeHeight(x: number) {
  return (
    0.1 +
    0.045 * Math.sin(x * 2.3 + 0.8) +
    0.03 * Math.sin(x * 5.1 + 2.1) +
    0.018 * Math.sin(x * 11.7)
  )
}

/**
 * The Andes from the kamon, drawn as a field of monospaced characters.
 * Purely decorative. Reduced motion gets a single still frame.
 */
export function AsciiAndes({ theme }: { theme: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hasRisen = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) {
      return
    }

    const styles = getComputedStyle(canvas)
    const ink = styles.color
    const accent = styles.getPropertyValue('--accent').trim() || ink
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let cell = 7
    let frame = 0
    let lastPaint = 0
    let start = 0
    let visible = true

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.font = FONT
      context.textBaseline = 'top'
      cell = context.measureText('0').width
    }

    const paint = (seconds: number, rise: number) => {
      const columns = Math.ceil(width / cell)
      const rows = Math.ceil(height / ROW_HEIGHT)
      const center = width * 0.5
      const unit = Math.min(height, width * MAX_UNIT_PER_WIDTH)
      const tick = Math.floor(seconds * 8)
      context.clearRect(0, 0, width, height)

      for (let row = 0; row < rows; row += 1) {
        const y = (row + 0.5) * ROW_HEIGHT
        const v = y / height
        const lines = LEVELS.map(() => '')
        let sunLine = ''

        for (let column = 0; column < columns; column += 1) {
          const px = (column + 0.5) * cell
          const u = (px - center) / unit
          const grain = noise(column, row)
          let level = -1
          let glyph = ' '
          let isSun = false

          if (v > HORIZON) {
            const depth = (v - HORIZON) / (1 - HORIZON)
            const wave = Math.sin(u * 9 + row * 1.9 + seconds * (0.5 + depth * 0.5))
            const inGlint = Math.abs(u - SUN.x) < SUN.radius * (0.5 + depth * 0.7)
            if (inGlint && wave + grain * 0.7 > 0.25) {
              isSun = true
              glyph = grain > 0.5 ? '=' : '-'
            } else if (wave > 0.35 + depth * 0.35) {
              level = depth < 0.35 ? 1 : 0
              glyph = grain > 0.55 ? '-' : '~'
            }
          } else {
            const elevation = ((HORIZON - v) * height) / unit
            let painted = false

            for (let index = PEAKS.length - 1; index >= 0 && !painted; index -= 1) {
              const peak = PEAKS[index]
              const offset = u - peak.x
              const ridge =
                peak.height -
                Math.abs(offset) * peak.slope +
                (noise(Math.floor(column / 2), index + 40) - 0.5) * 0.035
              const top = ridge * rise
              if (elevation < top) {
                const fromTop = (top - elevation) / peak.height
                const summit = elevation / (peak.height * rise)
                const snowLine = 0.68 + 0.09 * Math.sin(offset * 42 + index)
                // The sun sits on the right, so right faces catch the light.
                const lit = offset > 0 ? 0.56 : 0.24
                const tone = summit > snowLine ? 0.96 : lit + grain * 0.3 - fromTop * 0.12
                glyph = RAMP[Math.max(0, Math.min(RAMP.length - 1, Math.floor(tone * RAMP.length)))]
                level = summit > snowLine ? 3 : tone > 0.55 ? 2 : tone > 0.3 ? 1 : 0
                painted = true
              }
            }

            if (!painted && elevation < rangeHeight(u) * rise) {
              glyph = grain > 0.5 ? ':' : '.'
              level = 1
              painted = true
            }

            if (!painted) {
              const du = u - SUN.x
              const dv = elevation - SUN.elevation
              if (du * du + dv * dv < SUN.radius * SUN.radius) {
                isSun = true
                glyph = grain > 0.5 ? '#' : '%'
              } else if (grain > 0.955) {
                glyph = noise(column + tick * 0.01, row) > 0.5 ? '.' : '+'
                level = noise(column, row + Math.floor(seconds * 1.5 + grain * 90)) > 0.75 ? 2 : 0
              }
            }
          }

          const dx = px - pointer.x
          const dy = y - pointer.y
          if (glyph !== ' ' && dx * dx + dy * dy < SCRAMBLE_RADIUS * SCRAMBLE_RADIUS) {
            glyph = RAMP[Math.floor(noise(column + tick, row) * RAMP.length)]
            level = isSun ? level : 3
          }

          for (let index = 0; index < lines.length; index += 1) {
            lines[index] += !isSun && index === level ? glyph : ' '
          }
          sunLine += isSun ? glyph : ' '
        }

        const top = row * ROW_HEIGHT
        context.fillStyle = ink
        lines.forEach((line, index) => {
          context.globalAlpha = LEVELS[index]
          context.fillText(line, 0, top)
        })
        context.globalAlpha = 1
        context.fillStyle = accent
        context.fillText(sunLine, 0, top)
      }
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (!visible || now - lastPaint < FRAME_MS) {
        return
      }
      lastPaint = now
      start ||= now
      const progress = hasRisen.current ? 1 : Math.min(1, (now - start) / RISE_MS)
      hasRisen.current = progress === 1
      paint(now / 1000, 1 - Math.pow(1 - progress, 4))
    }

    const handlePointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
    }
    const clearPointer = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    resize()
    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reducedMotion) {
        paint(0, 1)
      }
    })
    resizeObserver.observe(canvas)

    if (reducedMotion) {
      paint(0, 1)
      return () => resizeObserver.disconnect()
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibilityObserver.observe(canvas)
    if (hasRisen.current) {
      // Keeps the scene on screen while the theme change is captured.
      paint(performance.now() / 1000, 1)
    }
    canvas.addEventListener('pointermove', handlePointer)
    canvas.addEventListener('pointerleave', clearPointer)
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      canvas.removeEventListener('pointermove', handlePointer)
      canvas.removeEventListener('pointerleave', clearPointer)
    }
  }, [theme])

  return <canvas className="andes" ref={canvasRef} aria-hidden="true" />
}
