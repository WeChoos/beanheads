import React from 'react'
import { Circle, Ellipse, G, Path } from '../primitives'
import { useTheme } from '../themeContext'

export interface FrameProps {
  cx: number
  cy: number
  r: number
}

const ring = (stroke: string, width: number, { cx, cy, r }: FrameProps, dash?: string) => (
  <Circle key={`${stroke}-${r}`} cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
)

/** Gold double ring. */
export const GoldFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return (
    <G>
      {ring(colors.outline, 44, p)}
      {ring('#F2C14E', 30, p)}
      {ring('#D9A02B', 6, p)}
    </G>
  )
}

/** Silver double ring. */
export const SilverFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return (
    <G>
      {ring(colors.outline, 44, p)}
      {ring('#D9DDE3', 30, p)}
      {ring('#AEB4BD', 6, p)}
    </G>
  )
}

/** Thick ink ring with a dashed inner line, like a comic panel border. */
export const InkFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return (
    <G>
      {ring(colors.outline, 34, p)}
      {ring(colors.white, 6, { ...p, r: p.r - 30 }, '18 14')}
    </G>
  )
}

/** Gold ring set with stars. */
export const StarsFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const stars = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 10 - Math.PI / 2
    return [p.cx + Math.cos(a) * p.r, p.cy + Math.sin(a) * p.r] as const
  })
  const star = (x: number, y: number) => {
    const pts: string[] = []
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 34 : 15
      const a = (Math.PI / 5) * i - Math.PI / 2
      pts.push(`${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`)
    }
    return `M${pts.join('L')}Z`
  }
  return (
    <G>
      {ring(colors.outline, 26, p)}
      {ring('#4E6A9E', 14, p)}
      {stars.map(([x, y]) => (
        <Path key={`${x}-${y}`} d={star(x, y)} fill="#F6C445" stroke={colors.outline} strokeWidth={7} strokeLinejoin="round" />
      ))}
    </G>
  )
}

/** Rainbow bands. */
export const RainbowFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const bands = ['#E5555B', '#F0A05A', '#F6D364', '#7DBE6B', '#5DA9DD', '#A58AD6']
  return (
    <G>
      {ring(colors.outline, 66, { ...p, r: p.r - 2 })}
      {bands.map((c, i) => ring(c, 10, { ...p, r: p.r + 25 - i * 10 }))}
    </G>
  )
}

/* Seasonal frames (B44): sold only during their season, kept for good once bought. */

const around = (p: FrameProps, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2
    return [p.cx + Math.cos(a) * p.r, p.cy + Math.sin(a) * p.r, a] as const
  })

/** Halloween: night-purple ring set with small pumpkins. */
export const PumpkinsFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return (
    <G>
      {ring(colors.outline, 30, p)}
      {ring('#4A3B6B', 18, p)}
      {around(p, 8).map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Path d={`M${x},${y - 20}L${x + 6},${y - 32}`} stroke="#4F7A3A" strokeWidth={7} strokeLinecap="round" />
          <Ellipse cx={x} cy={y} rx={30} ry={24} fill="#F0A05A" stroke={colors.outline} strokeWidth={7} />
          <Path d={`M${x},${y - 22}L${x},${y + 22}`} stroke="#C9742F" strokeWidth={4} />
        </G>
      ))}
    </G>
  )
}

/** Christmas: green ring with holly berries. */
export const HollyFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  return (
    <G>
      {ring(colors.outline, 32, p)}
      {ring('#3F8A4F', 20, p)}
      {around(p, 9).map(([x, y, a]) => {
        const lx = Math.cos(a + Math.PI / 2) * 22
        const ly = Math.sin(a + Math.PI / 2) * 22
        return (
          <G key={`${x}-${y}`}>
            <Ellipse cx={x - lx} cy={y - ly} rx={20} ry={11} fill="#2F6E3D" stroke={colors.outline} strokeWidth={6}
              transform={`rotate(${((a * 180) / Math.PI + 90).toFixed(1)} ${(x - lx).toFixed(1)} ${(y - ly).toFixed(1)})`} />
            <Ellipse cx={x + lx} cy={y + ly} rx={20} ry={11} fill="#2F6E3D" stroke={colors.outline} strokeWidth={6}
              transform={`rotate(${((a * 180) / Math.PI + 90).toFixed(1)} ${(x + lx).toFixed(1)} ${(y + ly).toFixed(1)})`} />
            <Circle cx={x - 6} cy={y} r={11} fill="#D94B4B" stroke={colors.outline} strokeWidth={5} />
            <Circle cx={x + 8} cy={y + 5} r={11} fill="#D94B4B" stroke={colors.outline} strokeWidth={5} />
          </G>
        )
      })}
    </G>
  )
}

/** Summer: sea-blue ring with a white wave line. */
export const WavesFrame = (p: FrameProps) => {
  const { colors } = useTheme()
  const n = 16
  const pts = Array.from({ length: n * 4 + 1 }, (_, i) => {
    const a = (Math.PI * 2 * i) / (n * 4)
    const r = p.r + Math.sin(i * (Math.PI / 2)) * 7
    return `${(p.cx + Math.cos(a) * r).toFixed(1)},${(p.cy + Math.sin(a) * r).toFixed(1)}`
  })
  return (
    <G>
      {ring(colors.outline, 40, p)}
      {ring('#4E9BC9', 28, p)}
      <Path d={`M${pts.join('L')}Z`} fill="none" stroke={colors.white} strokeWidth={6} strokeLinejoin="round" />
    </G>
  )
}
