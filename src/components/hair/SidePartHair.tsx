import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Classic short cut: a side part on the left, the fringe combed across to the right.
const HAIR =
  'M236,470C226,330 340,210 500,210C660,210 776,330 764,470L742,470Q728,372 652,346C584,326 488,334 418,298C360,318 292,372 262,470Z'
const SHADE = 'M236,470C226,330 340,210 500,210C430,230 380,262 418,298C360,318 292,372 262,470Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={HAIR} fill={base} />
      <Path d={SHADE} fill={shadow} />
      <Path d={HAIR} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M418,298Q416,252 446,216" fill="none" stroke={colors.outline} strokeWidth={10} strokeLinecap="round" />
      <Path d="M470,262Q590,250 690,318M462,298Q560,296 642,328" fill="none" stroke={shadow} strokeWidth={8} strokeLinecap="round" />
      <Path d="M560,234Q644,240 704,292" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </>
  )
}
