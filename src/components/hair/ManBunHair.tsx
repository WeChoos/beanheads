import React from 'react'
import { Circle, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

export { Front } from './ShortHair'

// Short sides and a small bun on top; the bun is hidden under a hat.
export const Back = ({ hairColor, hasHat }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  if (hasHat) return null
  return (
    <>
      <Path d="M462,236L470,196L530,196L538,236Z" fill={shadow} stroke={colors.outline} strokeWidth={10} strokeLinejoin="round" />
      <Circle cx={500} cy={158} r={58} fill={base} stroke={colors.outline} strokeWidth={12} />
      <Path d="M458,170Q470,128 520,120" fill="none" stroke={shadow} strokeWidth={14} strokeLinecap="round" />
      <Path d="M470,200Q500,212 530,200" fill="none" stroke={colors.outline} strokeWidth={8} strokeLinecap="round" />
    </>
  )
}
