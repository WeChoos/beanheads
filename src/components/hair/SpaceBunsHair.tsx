import React from 'react'
import { Circle, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

export { Front } from './LongHair'

// Two buns on top of the head; hidden under a hat.
const DOME = 'M214,540A288,288 0 0 1 786,540L786,560L214,560Z'

const Bun = ({ cx, cy, base, shadow, outline, white }: { cx: number; cy: number; base: string; shadow: string; outline: string; white: string }) => (
  <>
    <Circle cx={cx} cy={cy} r={78} fill={base} />
    <Path d={`M${cx - 78},${cy}A78,78 0 0 0 ${cx + 40},${cy + 67}A90,90 0 0 1 ${cx - 50},${cy - 60}Z`} fill={shadow} />
    <Circle cx={cx} cy={cy} r={78} fill="none" stroke={outline} strokeWidth={12} />
    <Path d={`M${cx - 30},${cy + 10}Q${cx - 20},${cy - 40} ${cx + 30},${cy - 30}M${cx - 10},${cy + 40}Q${cx + 40},${cy + 30} ${cx + 40},${cy - 10}`} fill="none" stroke={outline} strokeWidth={7} strokeLinecap="round" />
    <Path d={`M${cx + 20},${cy - 58}Q${cx + 50},${cy - 50} ${cx + 60},${cy - 25}`} fill="none" stroke={white} strokeWidth={8} strokeLinecap="round" />
  </>
)

export const Back = ({ hairColor, hasHat }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={DOME} fill={shadow} stroke={colors.outline} strokeWidth={12} />
      {!hasHat && (
        <>
          <Bun cx={300} cy={262} base={base} shadow={shadow} outline={colors.outline} white={colors.white} />
          <Bun cx={700} cy={262} base={base} shadow={shadow} outline={colors.outline} white={colors.white} />
        </>
      )}
    </>
  )
}

export const hatScale = 1.12
