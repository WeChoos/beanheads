import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Combed straight back from a high, rounded hairline.
const HAIR =
  'M236,470C222,316 340,186 500,186C660,186 778,316 764,470L742,470Q734,344 660,304Q600,288 548,298L500,322L452,298Q400,288 340,304Q266,344 258,470Z'
const SHADE = 'M236,470C222,316 340,186 500,186C420,200 360,240 340,304Q266,344 258,470Z'

export const Front = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={HAIR} fill={base} />
      <Path d={SHADE} fill={shadow} />
      <Path d={HAIR} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path
        d="M420,296Q422,240 456,208M470,300Q474,240 490,204M530,300Q526,240 510,204M580,296Q578,240 544,208M640,304Q630,250 592,216"
        fill="none"
        stroke={shadow}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <Path d="M600,236Q666,262 704,320" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </>
  )
}
