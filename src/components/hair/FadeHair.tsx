import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Faded sides (a light tint on the skin), a short squared top and a sharp line-up.
const SIDES =
  'M240,468C250,330 360,236 500,233C640,236 750,330 760,468L740,470Q728,400 700,352Q600,330 500,330Q400,330 300,352Q272,400 260,470Z'
const TOP = 'M300,352C300,256 392,196 500,196C608,196 700,256 700,352Q600,330 500,330Q400,330 300,352Z'
const TOP_SHADE = 'M300,352C300,256 392,196 500,196C430,216 392,280 398,334Q340,340 300,352Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={SIDES} fill={base} opacity={0.45} />
      <Path d={TOP} fill={base} />
      <Path d={TOP_SHADE} fill={shadow} />
      <Path d={TOP} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path
        d="M440,248l-8,28M500,240l0,30M560,248l8,28M620,262l12,26M470,290l-4,24M530,290l4,24M590,300l8,22"
        fill="none"
        stroke={shadow}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <Path d="M540,222Q610,228 660,262" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </>
  )
}
