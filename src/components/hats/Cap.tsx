import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'

const crown =
  'M238,392C238,250,350,168,500,168S762,250,762,392C600,360,400,360,238,392Z'
const visor =
  'M212,402C390,346,610,346,788,402C800,420,792,438,772,442C600,412,400,412,228,442C208,438,200,420,212,402Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]

  return (
    <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <Path d={crown} fill={base} />
      <Path
        d="M238,392C238,250,350,168,500,168C412,196,352,282,352,370C310,374,272,382,238,392Z"
        fill={shadow}
      />
      <Path
        d="M500,176C452,236,438,300,440,364M500,176C548,236,562,300,560,364"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
      <Path
        d="M300,262C330,226,370,204,410,192"
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth={12}
      />
      <Path
        d={crown}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Circle
        cx="500"
        cy="170"
        r="18"
        fill={shadow}
        stroke={colors.outline}
        strokeWidth={10}
      />
      <Path d={visor} fill={base} />
      <Path
        d="M228,442C400,412,600,412,772,442C792,438,800,420,788,402C780,414,770,420,752,420C600,396,400,396,248,420C230,420,220,414,212,402C200,420,208,438,228,442Z"
        fill={shadow}
      />
      <Path
        d={visor}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
    </G>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
