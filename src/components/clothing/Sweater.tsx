import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from './types'
import { Shirt } from './Shirt'

const neck = 'M436,756C450,812,550,812,564,756'

export const Back = (props: ClothingProps) => <Shirt {...props} />

/** Ribbed crew neck, a knit band across the chest and ribbed cuffs. */
export const Front = ({ color }: ClothingProps) => {
  const { colors } = useTheme()
  const { shadow } = colors.clothing[color]
  const zigzag = Array.from({ length: 9 }, (_, i) => `${388 + i * 28},${i % 2 === 0 ? 880 : 906}`).join(' L')
  return (
    <>
      <Path d={neck} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={40} />
      <Path d={neck} fill="none" stroke={shadow} strokeLinecap="round" strokeWidth={24} />
      <Path
        d="M452,770L458,784M476,786L478,800M500,792L500,806M524,786L522,800M548,770L542,784"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={5}
      />
      <Path d={`M${zigzag}`} fill="none" stroke={shadow} strokeLinejoin="round" strokeWidth={14} />
      <Path d={`M${zigzag}`} transform="translate(0,34)" fill="none" stroke={shadow} strokeLinejoin="round" strokeWidth={8} />
      {/* Cuffs at the end of each sleeve. */}
      <Path d="M312,872C332,884,352,884,368,876" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={30} />
      <Path d="M312,872C332,884,352,884,368,876" fill="none" stroke={shadow} strokeLinecap="round" strokeWidth={16} />
      <Path d="M632,876C650,884,668,884,684,874" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={30} />
      <Path d="M632,876C650,884,668,884,684,874" fill="none" stroke={shadow} strokeLinecap="round" strokeWidth={16} />
    </>
  )
}
