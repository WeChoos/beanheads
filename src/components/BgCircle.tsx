import React from 'react'
import { Circle } from '../primitives'
import { useTheme } from '../themeContext'
import { colors } from '../theme'

export interface BgCircleProps {
  circleColor: keyof typeof colors.bgColors
  /** Overrides circleColor (the player's chosen background). */
  color?: string
}

export const BgCircle = ({ circleColor, color: override }: BgCircleProps) => {
  const { colors } = useTheme()

  const color = override ?? colors.bgColors[circleColor]

  return <Circle cx="500" cy="630.1601" r="332.441995" fill={color} />
}
