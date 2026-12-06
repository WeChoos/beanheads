import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const INNER = '#F4A6B8'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  const band = 'M262,400C280,270,380,214,500,214S720,270,738,400'
  return (
    <Scaled scale={scale}>
      <Shape d="M290,300L300,130L430,234Z" fill={base} />
      <Path d="M318,272L322,186L392,240Z" fill={INNER} />
      <Shape d="M710,300L700,130L570,234Z" fill={base} />
      <Path d="M682,272L678,186L608,240Z" fill={INNER} />
      <Path d={band} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={36} />
      <Path d={band} fill="none" stroke={shadow} strokeLinecap="round" strokeWidth={14} />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
