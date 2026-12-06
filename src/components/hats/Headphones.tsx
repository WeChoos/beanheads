import React from 'react'
import { Path, Rect } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled } from './_hat'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  const band = 'M246,450C226,250,350,170,500,170S774,250,754,450'
  return (
    <Scaled scale={scale}>
      <Path d={band} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={52} />
      <Path d={band} fill="none" stroke={base} strokeLinecap="round" strokeWidth={28} />
      {[204, 716].map((x) => (
        <React.Fragment key={x}>
          <Rect x={x} y={420} width={80} height={150} rx={34} fill={base} stroke={colors.outline} strokeWidth={12} />
          <Rect x={x + (x < 500 ? 46 : 0)} y={444} width={34} height={102} rx={14} fill={shadow} stroke={colors.outline} strokeWidth={10} />
        </React.Fragment>
      ))}
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
