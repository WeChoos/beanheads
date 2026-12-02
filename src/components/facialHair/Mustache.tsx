import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { FacialHairProps } from './types'

export const MUSTACHE =
  'M500,586C478,566 446,568 428,592C426,602 432,608 442,608C458,598 478,596 500,602C522,596 542,598 558,608C568,608 574,602 572,592C554,568 522,566 500,586Z'

export const Mustache = ({ color }: FacialHairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[color]
  return (
    <>
      <Path d={MUSTACHE} fill={base} />
      <Path d="M500,586C478,566 446,568 428,592C426,602 432,608 442,608C460,590 480,586 500,590Z" fill={shadow} />
      <Path d={MUSTACHE} fill="none" stroke={colors.outline} strokeWidth={10} strokeLinejoin="round" />
    </>
  )
}
