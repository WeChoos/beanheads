import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { FacialHairProps } from './types'
import { MUSTACHE } from './Mustache'

// Full beard from the sideburns down past the collar, ending in a point.
const BEARD =
  'M236,540C240,640 290,720 360,770C400,800 420,860 440,920C460,960 480,976 500,990C520,976 540,960 560,920C580,860 600,800 640,770C710,720 760,640 764,540C730,600 690,650 640,660C600,668 560,650 500,650C440,650 400,668 360,660C310,650 270,600 236,540Z'
const SHADE =
  'M236,540C240,640 290,720 360,770C400,800 420,860 440,920C460,960 480,976 500,990C470,930 440,840 420,780C380,740 330,700 300,640C280,610 250,570 236,540Z'

export const LongBeard = ({ color }: FacialHairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[color]
  return (
    <>
      <Path d={BEARD} fill={base} />
      <Path d={SHADE} fill={shadow} />
      <Path d={BEARD} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M470,760Q480,840 500,900M540,770Q536,840 524,880M420,720Q430,780 456,820" fill="none" stroke={colors.outline} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
      <Path d={MUSTACHE} fill={base} stroke={colors.outline} strokeWidth={10} strokeLinejoin="round" />
    </>
  )
}
