import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const top =
  'M246,360C222,286,320,206,492,198C676,190,800,252,780,330C772,364,722,378,660,370C540,354,400,356,306,382C276,390,252,382,246,360Z'
const band =
  'M262,352C390,318,600,316,744,344C750,362,742,376,728,378C596,354,404,356,278,388C262,382,256,368,262,352Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  return (
    <Scaled scale={scale}>
      <Shape d="M510,204C506,180,516,160,536,152" fill="none" />
      <Shape d={top} fill={base} />
      <Path
        d="M246,360C222,286,320,206,492,198C392,228,330,280,318,374C292,384,252,382,246,360Z"
        fill={shadow}
      />
      <Path
        d="M560,232C640,236,712,262,742,300"
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth={12}
        opacity={0.6}
      />
      <Shape d={band} fill={shadow} width={10} />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
