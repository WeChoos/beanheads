import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'

const khaki = {
  base: '#D9C28F',
  shadow: '#BFA46F',
  dark: '#A88B57',
}

const dome =
  'M262,372C252,226,360,138,500,138S748,226,738,372C590,350,410,350,262,372Z'
const band =
  'M262,372C410,350,590,350,738,372L742,318C590,294,410,294,258,318Z'
const brim =
  'M168,406C300,334,700,334,832,406C846,420,836,438,812,438C640,398,360,398,188,438C164,438,154,420,168,406Z'

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]

  return (
    <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <Path d={dome} fill={khaki.base} />
      <Path
        d="M262,372C252,226,360,138,500,138C420,170,370,250,372,356C334,358,296,364,262,372Z"
        fill={khaki.shadow}
      />
      <Path
        d="M500,146C470,200,462,256,464,300M500,146C530,200,538,256,536,300"
        fill="none"
        stroke={khaki.dark}
        strokeLinecap="round"
        strokeWidth={8}
      />
      <Path
        d="M318,250C340,208,376,178,416,162"
        fill="none"
        stroke={colors.white}
        strokeLinecap="round"
        strokeWidth={12}
      />
      <Path
        d={dome}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Circle
        cx="500"
        cy="138"
        r="20"
        fill={khaki.shadow}
        stroke={colors.outline}
        strokeWidth={10}
      />
      <Path d={band} fill={base} />
      <Path
        d="M262,372C310,364,350,358,396,355L392,302C346,306,302,311,258,318Z"
        fill={shadow}
      />
      <Path
        d={band}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={brim} fill={khaki.base} />
      <Path
        d="M188,438C360,398,640,398,812,438C836,438,846,420,832,406C820,414,804,416,790,414C630,380,370,380,210,414C196,416,180,414,168,406C154,420,164,438,188,438Z"
        fill={khaki.shadow}
      />
      <Path
        d={brim}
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
