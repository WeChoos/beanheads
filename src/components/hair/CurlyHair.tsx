import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { arcPoints, scallop, shift } from './shapes'

// Curly mass around the head down to the jaw, and a curly fringe.
const MASS = arcPoints(500, 470, 312, 138, 402, 16)
const MASS_D = `${scallop(MASS)}Q500,760 ${MASS[0][0]},${MASS[0][1]}Z`
const LIT = shift(MASS, 14, -8, 0.95, 500, 470)
const LIT_D = `${scallop(LIT)}Q500,740 ${LIT[0][0]},${LIT[0][1]}Z`

const FRINGE_TOP = arcPoints(500, 500, 282, 186, 354, 9)
const FRINGE_LOW = [
  [776, 470], [742, 418], [694, 394], [640, 386], [588, 398], [536, 386],
  [484, 398], [432, 386], [380, 398], [330, 396], [286, 422], [224, 470],
] as const
const FRINGE_D = `${scallop(FRINGE_TOP)}${scallop(FRINGE_LOW, 1, false)}Z`

export const Back = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={MASS_D} fill={shadow} />
      <Path d={LIT_D} fill={base} />
      <Path d={MASS_D} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
    </>
  )
}

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={FRINGE_D} fill={base} />
      <Path d="M300,412Q330,300 430,262" fill="none" stroke={shadow} strokeWidth={22} strokeLinecap="round" />
      <Path d={FRINGE_D} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M560,262Q620,268 664,300" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" />
    </>
  )
}

export const hatScale = 1.12
export const wardrobeHatScale = 1.2
