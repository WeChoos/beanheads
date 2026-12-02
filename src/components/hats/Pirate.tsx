import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'

const felt = {
  base: '#4A4458',
  shadow: '#38334A',
  trim: '#EFD9A0',
}

const crown =
  'M318,330C318,190,400,132,500,132S682,190,682,330Z'
const brim =
  'M164,236C240,250,300,300,360,300C420,300,460,280,500,280S580,300,640,300C700,300,760,250,836,236C836,316,770,384,690,404C620,420,560,428,500,440C440,428,380,420,310,404C230,384,164,316,164,236Z'
const trimLine =
  'M176,250C246,268,302,314,360,314C420,314,460,294,500,294S580,314,640,314C698,314,754,268,824,250'

export const Front = ({ scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  return (
    <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <Path d={crown} fill={felt.shadow} />
      <Path
        d={crown}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={brim} fill={felt.base} />
      <Path
        d="M164,236C240,250,300,300,360,300C380,300,398,298,414,294C372,330,350,380,350,414C336,412,322,408,310,404C230,384,164,316,164,236Z"
        fill={felt.shadow}
      />
      <Path
        d={trimLine}
        fill="none"
        stroke={felt.trim}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={14}
      />
      <Path
        d={brim}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path
        d="M462,334L538,400M538,334L462,400"
        fill="none"
        stroke={felt.trim}
        strokeLinecap="round"
        strokeWidth={14}
      />
      <Circle cx="500" cy="352" r="26" fill={felt.trim} />
      <Path d="M484,368h32v16h-32Z" fill={felt.trim} />
      <Circle cx="490" cy="352" r="7" fill={felt.shadow} />
      <Circle cx="510" cy="352" r="7" fill={felt.shadow} />
    </G>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
