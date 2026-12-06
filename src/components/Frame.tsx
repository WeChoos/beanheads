import React from 'react'
import { Circle, G, Path } from '../primitives'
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
