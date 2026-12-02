import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'

const gold = {
  base: '#F6C445',
  shadow: '#DDA42A',
}

const gems = {
  red: '#D9534F',
  blue: '#4FA7DC',
}

const body =
  'M296,338L284,176L368,250L408,150L460,236L500,124L540,236L592,150L632,250L716,176L704,338C570,318,430,318,296,338Z'
const band =
  'M296,338C430,318,570,318,704,338L708,286C570,266,430,266,292,286Z'

const tips: [number, number][] = [
  [284, 176],
  [408, 150],
  [500, 124],
  [592, 150],
  [716, 176],
]

export const Front = ({ scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  return (
    <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <Path d={body} fill={gold.base} />
      <Path
        d="M296,338L284,176L368,250L408,150L400,300C370,304,330,312,296,338Z"
        fill={gold.shadow}
      />
      <Path
        d={body}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={band} fill={gold.base} />
      <Path
        d="M296,338C330,332,362,328,396,325L394,276C360,278,326,282,292,286Z"
        fill={gold.shadow}
      />
      <Path
        d={band}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      {tips.map(([cx, cy]) => (
        <Circle
          key={cx}
          cx={cx}
          cy={cy}
          r="17"
          fill={gold.base}
          stroke={colors.outline}
          strokeWidth={10}
        />
      ))}
      <Path
        d="M500,282L526,304L500,328L474,304Z"
        fill={gems.red}
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={9}
      />
      <Circle
        cx="400"
        cy="303"
        r="14"
        fill={gems.blue}
        stroke={colors.outline}
        strokeWidth={9}
      />
      <Circle
        cx="600"
        cy="303"
        r="14"
        fill={gems.blue}
        stroke={colors.outline}
        strokeWidth={9}
      />
      <Path
        d="M500,214L512,236L500,258L488,236Z"
        fill={gems.red}
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={8}
      />
      <Path
        d="M560,288C600,288,640,292,672,298"
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth={8}
        opacity={0.7}
      />
    </G>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
