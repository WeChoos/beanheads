import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

export { Front } from './LongHair'

// Long hair whose sides fall in waves past the shoulders.
const OUTER =
  'M200,510A301,301 0 0 1 802,510' +
  'C802,580 860,620 840,690S780,790 812,860S870,960 830,1040L170,1040' +
  'C130,960 220,930 188,860S140,760 160,690S198,580 200,510Z'
const SHADE =
  'M200,510C198,580 140,620 160,690S220,790 188,860S130,960 170,1040L300,1040' +
  'C280,900 250,760 262,600Q270,480 330,360Q240,420 200,510Z'

export const Back = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={OUTER} fill={base} />
      <Path d={SHADE} fill={shadow} />
      <Path d={OUTER} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
    </>
  )
}

export const hatScale = 1.12
