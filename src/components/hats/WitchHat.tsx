import React from 'react'
import { Path, Rect } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const GOLD = '#F2C14E'

const cone =
  'M318,340C380,290,420,190,458,100C480,48,548,30,600,56C560,72,540,112,542,170C548,250,610,306,682,340Z'
const band = 'M330,330C440,300,560,300,672,330L654,290C560,268,440,268,348,290Z'
const brim =
  'M180,352C180,312,330,300,500,300S820,312,820,352C820,392,680,408,500,408S180,392,180,352Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  return (
    <Scaled scale={scale}>
      <Shape d={cone} fill={base} />
      <Path d="M318,340C380,290,420,190,458,100C440,190,430,270,440,322Z" fill={shadow} />
      <Shape d={band} fill={colors.outline} width={10} />
      <Rect x={474} y={276} width={52} height={40} rx={6} fill="none" stroke={GOLD} strokeWidth={10} />
      <Shape d={brim} fill={base} />
      <Path
        d="M192,364C240,392,360,400,500,400S760,392,808,364C790,394,660,406,500,406S210,394,192,364Z"
        fill={shadow}
      />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
