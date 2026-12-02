import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Shaved sides (a light tint on the skin) and a long swept top.
const SIDES = 'M240,452C250,330 360,240 500,233C640,240 750,330 760,452Q700,380 640,360L360,360Q300,380 240,452Z'
const TOP =
  'M262,430C262,268 380,196 506,190C640,184 748,240 760,330C724,300 676,286 620,290C560,296 520,320 470,352C410,390 320,420 262,430Z'
const TOP_SHADE = 'M262,430C262,268 380,196 506,190C430,220 370,290 360,400C320,416 290,424 262,430Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={SIDES} fill={base} opacity={0.5} />
      <Path d={TOP} fill={base} />
      <Path d={TOP_SHADE} fill={shadow} />
      <Path d={TOP} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M430,250Q520,222 610,236M470,300Q560,262 660,262" fill="none" stroke={shadow} strokeWidth={8} strokeLinecap="round" />
      <Path d="M520,214Q600,210 664,232" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" />
    </>
  )
}

export const hatScale = 1
