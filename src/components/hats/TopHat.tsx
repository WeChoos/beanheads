import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const crown = 'M362,330L350,90C450,72,550,72,650,90L638,330Z'
const top = 'M350,90C450,108,550,108,650,90C550,72,450,72,350,90Z'
const band = 'M357,250C452,262,548,262,643,250L639,316C546,328,454,328,361,316Z'
const brim =
  'M262,330C262,300,370,296,500,296S738,300,738,330C738,366,640,384,500,384S262,366,262,330Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  return (
    <Scaled scale={scale}>
      <Shape d={crown} fill={colors.clothing.black.base} />
      <Path d="M362,330L350,90C380,96,400,98,420,100L424,330Z" fill={colors.clothing.black.shadow} />
      <Shape d={top} fill={colors.clothing.black.shadow} width={10} />
      <Shape d={band} fill={base} width={10} />
      <Path d="M361,316C380,318,400,320,420,322L418,256C396,254,376,252,357,250Z" fill={shadow} />
      <Shape d={brim} fill={colors.clothing.black.base} />
      <Path
        d="M410,140L414,230"
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth={10}
        opacity={0.5}
      />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
