import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { FacialHairProps } from './types'
import { MUSTACHE } from './Mustache'

const CHIN = 'M440,672C452,690 476,698 500,698C524,698 548,690 560,672C574,700 566,744 538,768C522,782 478,782 462,768C434,744 426,700 440,672Z'

export const Goatee = ({ color }: FacialHairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[color]
  return (
    <>
      <Path d={CHIN} fill={base} />
      <Path d="M440,672C426,700 434,744 462,768C474,778 486,781 494,781C470,750 458,712 466,690C456,686 446,680 440,672Z" fill={shadow} />
      <Path d={CHIN} fill="none" stroke={colors.outline} strokeWidth={10} strokeLinejoin="round" />
      <Path d={MUSTACHE} fill={base} stroke={colors.outline} strokeWidth={10} strokeLinejoin="round" />
    </>
  )
}
