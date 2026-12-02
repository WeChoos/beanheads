import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Rows braided close to the scalp, running from the hairline to the crown.
const CAP = 'M248,440C262,320 370,236 500,233C630,236 738,320 752,440Q630,384 500,384Q370,384 248,440Z'
const ROWS = [-230, -160, -90, -25, 40, 105, 170, 235].map((dx) => {
  const x0 = 500 + dx
  const y0 = 384 + Math.abs(dx) * Math.abs(dx) * 0.0009 + Math.abs(dx) * 0.03
  const x1 = 500 + dx * 0.35
  const y1 = 246 + Math.abs(dx) * 0.1
  return `M${x0.toFixed(1)},${y0.toFixed(1)}Q${(500 + dx * 0.8).toFixed(1)},${(300 + Math.abs(dx) * 0.08).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`
})

export const Front = ({ hairColor }: HairProps) => {
  const { colors, skin } = useTheme()
  const { base } = colors.hair[hairColor]
  return (
    <>
      <Path d={CAP} fill={skin.shadow} />
      {ROWS.map((d) => (
        <Path key={d} d={d} fill="none" stroke={base} strokeWidth={30} strokeLinecap="round" />
      ))}
      {ROWS.map((d) => (
        <Path key={`t${d}`} d={d} fill="none" stroke={colors.white} strokeWidth={18} strokeDasharray="5 14" opacity={0.3} />
      ))}
      <Path d={CAP} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
    </>
  )
}

export const hatScale = 1
