import React from 'react'
import { G, Path, Rect } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

// Locs: a dome and long rope-like strands, two of them falling in front of each cheek.
const DOME = 'M214,560A288,288 0 0 1 786,560L786,600L214,600Z'
const BACK_LOCS = [226, 270, 314, 686, 730, 774]
const FRONT_LOCS = [226, 256, 744, 774]
const CAP =
  'M500,226C362,226 250,322 236,452Q300,420 344,352Q420,392 498,330Q576,392 656,352Q700,420 764,452C750,322 638,226 500,226Z'

const Loc = ({ x, y0, y1, fill, outline, shadow: tick }: { x: number; y0: number; y1: number; fill: string; outline: string; shadow: string }) => {
  const ticks = []
  for (let y = y0 + 50; y < y1 - 20; y += 48) {
    ticks.push(<Path key={y} d={`M${x - 15},${y}Q${x},${y + 10} ${x + 15},${y}`} fill="none" stroke={tick} strokeWidth={6} strokeLinecap="round" opacity={0.3} />)
  }
  return (
    <G>
      <Rect x={x - 21} y={y0} width={42} height={y1 - y0} rx={21} fill={fill} stroke={outline} strokeWidth={10} />
      {ticks}
    </G>
  )
}

export const Back = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={DOME} fill={shadow} stroke={colors.outline} strokeWidth={12} />
      {BACK_LOCS.map((x, i) => (
        <Loc key={x} x={x} y0={400} y1={860 + (i % 2) * 40} fill={i < 3 ? shadow : base} outline={colors.outline} shadow={i < 3 ? base : shadow} />
      ))}
    </>
  )
}

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={CAP} fill={base} />
      <Path d="M340,262Q272,320 250,420Q290,390 330,330Z" fill={shadow} />
      <Path d={CAP} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      {FRONT_LOCS.map((x, i) => (
        <Loc key={x} x={x} y0={i % 2 ? 430 : 450} y1={i % 2 ? 660 : 720} fill={base} outline={colors.outline} shadow={colors.white} />
      ))}
      <Path d="M430,262Q470,250 520,252" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" />
    </>
  )
}

export const hatScale = 1.12
