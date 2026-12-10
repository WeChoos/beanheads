import React from 'react'
import { Circle, Ellipse, G, Path } from '../primitives'
import { useTheme } from '../themeContext'

/**
 * A frame is a thick band drawn on top of the avatar, flush with its outer edge, so it reads as
 * the rim of the round avatar at every size (a 36 px face in a list keeps a 3 px band).
 * `r` is the radius of the band's middle line; every width scales with it.
 */
export interface FrameProps {
  cx: number
  cy: number
  r: number
}

/** Band width and outline width at the reference radius (the unmasked avatar, r = 447). */
const REF_R = 447
export const FRAME_BAND = 96
const OUTLINE = 8

const unit = (p: FrameProps) => p.r / REF_R

const ring = (stroke: string, width: number, { cx, cy, r }: FrameProps, dash?: string) => (
  <Circle key={`${stroke}-${r}-${width}`} cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
)

/** The inked band every frame sits on: outline on both edges, `fill` in between. */
const band = (p: FrameProps, fill: string, outline: string) => {
  const u = unit(p)
  return (
    <G>
      {ring(outline, FRAME_BAND * u, p)}
      {ring(fill, (FRAME_BAND - OUTLINE * 2) * u, p)}
    </G>
  )
}

/** A metal band with a light bevel inside and a shade outside. */
const metal = (p: FrameProps, base: string, light: string, shade: string, outline: string) => {
  const u = unit(p)
  return (
    <G>
      {band(p, base, outline)}
      {ring(light, 14 * u, { ...p, r: p.r - 22 * u })}
      {ring(shade, 14 * u, { ...p, r: p.r + 22 * u })}
    </G>
  )
}

const around = (p: FrameProps, n: number, offset = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * 2 * (i + offset)) / n - Math.PI / 2
    return [p.cx + Math.cos(a) * p.r, p.cy + Math.sin(a) * p.r, a] as const
  })

/** Gold band. */
export const GoldFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return metal(p, '#F2C14E', '#FFE49A', '#C98A1E', colors.outline)
}

/** Silver band. */
export const SilverFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return metal(p, '#D9DDE3', '#F7F8FA', '#9AA1AB', colors.outline)
}

/** Ink band with a dashed white line, like a comic panel border. */
export const InkFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  return (
    <G>
      {ring(colors.outline, FRAME_BAND * u, p)}
      {ring(colors.white, 10 * u, p, `${26 * u} ${18 * u}`)}
    </G>
  )
}

const starPath = (x: number, y: number, outer: number, inner: number) => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
}

/** Night-blue band set with gold stars. */
export const StarsFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  return (
    <G>
      {band(p, '#3E5C96', colors.outline)}
      {around(p, 8).map(([x, y]) => (
        <Path key={`${x}-${y}`} d={starPath(x, y, 46 * u, 21 * u)} fill="#F6C445" stroke={colors.outline} strokeWidth={6 * u} strokeLinejoin="round" />
      ))}
    </G>
  )
}

/** Rainbow bands. */
export const RainbowFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  const bands = ['#E5555B', '#F0A05A', '#F6D364', '#7DBE6B', '#5DA9DD', '#A58AD6']
  const w = ((FRAME_BAND - OUTLINE * 2) * u) / bands.length
  const outer = p.r + ((FRAME_BAND / 2 - OUTLINE) * u)
  return (
    <G>
      {ring(colors.outline, FRAME_BAND * u, p)}
      {bands.map((c, i) => ring(c, w + 0.5, { ...p, r: outer - w * (i + 0.5) }))}
    </G>
  )
}

/* Seasonal frames (B44): sold only during their season, kept for good once bought. */

/** Halloween: night-purple band set with small pumpkins. */
export const PumpkinsFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  return (
    <G>
      {band(p, '#4A3B6B', colors.outline)}
      {around(p, 6, 0.5).map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Path d={`M${x},${y - 33 * u}L${x + 9 * u},${y - 48 * u}`} stroke="#4F7A3A" strokeWidth={9 * u} strokeLinecap="round" />
          <Ellipse cx={x} cy={y} rx={46 * u} ry={38 * u} fill="#F0A05A" stroke={colors.outline} strokeWidth={6 * u} />
          <Path d={`M${x},${y - 36 * u}L${x},${y + 36 * u}`} stroke="#C9742F" strokeWidth={6 * u} />
        </G>
      ))}
    </G>
  )
}

/** Christmas: green band with holly leaves and berries. */
export const HollyFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  return (
    <G>
      {band(p, '#3F8A4F', colors.outline)}
      {around(p, 7).map(([x, y, a]) => {
        const lx = Math.cos(a + Math.PI / 2) * 34 * u
        const ly = Math.sin(a + Math.PI / 2) * 34 * u
        const deg = ((a * 180) / Math.PI + 90).toFixed(1)
        return (
          <G key={`${x}-${y}`}>
            <Ellipse cx={x - lx} cy={y - ly} rx={36 * u} ry={19 * u} fill="#2C6B3A" stroke={colors.outline} strokeWidth={6 * u}
              transform={`rotate(${deg} ${(x - lx).toFixed(1)} ${(y - ly).toFixed(1)})`} />
            <Ellipse cx={x + lx} cy={y + ly} rx={36 * u} ry={19 * u} fill="#2C6B3A" stroke={colors.outline} strokeWidth={6 * u}
              transform={`rotate(${deg} ${(x + lx).toFixed(1)} ${(y + ly).toFixed(1)})`} />
            <Circle cx={x - 11 * u} cy={y - 5 * u} r={18 * u} fill="#E04848" stroke={colors.outline} strokeWidth={5 * u} />
            <Circle cx={x + 12 * u} cy={y + 9 * u} r={18 * u} fill="#E04848" stroke={colors.outline} strokeWidth={5 * u} />
          </G>
        )
      })}
    </G>
  )
}

/** Summer: sea-blue band with a white wave line. */
export const WavesFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const u = unit(p)
  const n = 18
  const pts = Array.from({ length: n * 4 + 1 }, (_, i) => {
    const a = (Math.PI * 2 * i) / (n * 4)
    const r = p.r + Math.sin(i * (Math.PI / 2)) * 12 * u
    return `${(p.cx + Math.cos(a) * r).toFixed(1)},${(p.cy + Math.sin(a) * r).toFixed(1)}`
  })
  return (
    <G>
      {band(p, '#4E9BC9', colors.outline)}
      <Path d={`M${pts.join('L')}Z`} fill="none" stroke={colors.white} strokeWidth={8 * u} strokeLinejoin="round" />
    </G>
  )
}
