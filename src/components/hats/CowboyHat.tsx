import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const crown =
  'M332,336C318,240,356,142,420,142C462,142,470,176,500,176C530,176,538,142,580,142C644,142,682,240,668,336Z'
const brim =
  'M138,322C150,292,246,330,330,334L670,334C754,330,850,292,862,322C874,388,720,416,500,416C280,416,126,388,138,322Z'
const band = 'M326,282C440,270,560,270,674,282L670,334C560,324,440,324,330,334Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  return (
    <Scaled scale={scale}>
      <Shape d={crown} fill={base} />
      <Path d="M332,336C318,240,356,142,420,142C392,190,388,270,402,334Z" fill={shadow} />
      <Path
        d="M500,184C492,224,494,262,500,276"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
      <Shape d={band} fill={colors.outline} width={10} />
      <Shape d={brim} fill={base} />
      <Path
        d="M150,334C180,380,300,400,500,402C700,400,820,380,850,334C840,372,720,404,500,404C280,404,160,372,150,334Z"
        fill={shadow}
      />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
