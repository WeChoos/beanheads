import React from 'react'
import { Circle, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from './types'
import { Shirt } from './Shirt'

export const Back = (props: ClothingProps) => <Shirt {...props} />

/** Open jacket: a white tee in the opening, folded lapels and buttons. */
export const Front = ({ color }: ClothingProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  const tee = color === 'white' ? colors.clothing.blue : colors.clothing.white
  return (
    <>
      <Path d="M440,758C452,806,548,806,560,758L548,1000L452,1000Z" fill={tee.base} />
      <Path d="M440,758C452,806,548,806,560,758L548,1000L452,1000Z" fill="none" stroke={colors.outline} strokeWidth={12} />
      <Path d="M440,758C456,800,544,800,560,758" fill="none" stroke={colors.outline} strokeWidth={10} />
      <Path d="M386,760L440,758L476,868L446,888Z" fill={base} />
      <Path d="M386,760L440,758L476,868L446,888Z" fill={shadow} opacity={0.6} />
      <Path d="M386,760L440,758L476,868L446,888Z" fill="none" stroke={colors.outline} strokeLinejoin="round" strokeWidth={10} />
      <Path d="M614,760L560,758L524,868L554,888Z" fill={base} />
      <Path d="M614,760L560,758L524,868L554,888Z" fill={shadow} opacity={0.6} />
      <Path d="M614,760L560,758L524,868L554,888Z" fill="none" stroke={colors.outline} strokeLinejoin="round" strokeWidth={10} />
      {[918, 968].map((y) => (
        <Circle key={y} cx={566} cy={y} r={10} fill={shadow} stroke={colors.outline} strokeWidth={6} />
      ))}
    </>
  )
}
