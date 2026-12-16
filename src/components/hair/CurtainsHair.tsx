import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Middle part, two curtains falling to the sides of the forehead.
const HAIR =
  'M236,470C226,330 340,210 500,210C660,210 774,330 764,470L742,470Q740,392 700,356C640,330 556,316 500,262C444,316 360,330 300,356Q260,392 258,470Z'
const SHADE = 'M236,470C226,330 340,210 500,210C420,232 380,296 300,356Q260,392 258,470Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={HAIR} fill={base} />
      <Path d={SHADE} fill={shadow} />
      <Path d={HAIR} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M500,262L500,222" fill="none" stroke={colors.outline} strokeWidth={10} strokeLinecap="round" />
      <Path d="M540,262Q620,280 700,340M470,266Q400,290 330,330" fill="none" stroke={shadow} strokeWidth={8} strokeLinecap="round" />
      <Path d="M560,234Q650,246 706,300" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </>
  )
}
