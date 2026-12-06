import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled, Shape } from './_hat'

const puff =
  'M340,272C270,262,250,170,320,140C340,80,420,70,450,106C470,52,560,46,580,104C620,66,700,90,690,156C760,180,740,270,660,272Z'
const band = 'M334,262C444,252,556,252,666,262L670,366C556,354,444,354,330,366Z'

/** Always white: a chef's toque in any other color reads as a different hat. */
export const Front = ({ scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing.white
  return (
    <Scaled scale={scale}>
      <Shape d={puff} fill={base} />
      <Path
        d="M340,272C270,262,250,170,320,140C310,190,330,240,400,262Z"
        fill={shadow}
      />
      <Path
        d="M420,250C430,200,428,160,412,128M580,250C574,200,580,160,600,128"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
      <Shape d={band} fill={base} />
      <Path d="M334,262C360,260,380,258,402,257L400,358C376,360,354,362,330,366Z" fill={shadow} />
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
