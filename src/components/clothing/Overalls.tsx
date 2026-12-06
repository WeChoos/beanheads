import React from 'react'
import { Circle, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from './types'
import { Shirt } from './Shirt'

const GOLD = '#F2C14E'

/** The tee under the overalls: white, or blue when the overalls are white. */
const teeColor = (color: ClothingProps['color']): ClothingProps['color'] => (color === 'white' ? 'blue' : 'white')

export const Back = ({ color, graphic }: ClothingProps) => <Shirt color={teeColor(color)} graphic={graphic} />

/** Bib and straps over the tee. */
export const Front = ({ color }: ClothingProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  const bib = 'M410,880L590,880L604,1000L396,1000Z'
  return (
    <>
      {['M404,768L430,886', 'M596,768L570,886'].map((d) => (
        <React.Fragment key={d}>
          <Path d={d} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={40} />
          <Path d={d} fill="none" stroke={base} strokeLinecap="round" strokeWidth={24} />
        </React.Fragment>
      ))}
      <Path d={bib} fill={base} />
      <Path d="M430,912L570,912L576,968L424,968Z" fill={shadow} />
      <Path d={bib} fill="none" stroke={colors.outline} strokeLinejoin="round" strokeWidth={12} />
      <Path d="M430,912L570,912L576,968L424,968Z" fill="none" stroke={colors.outline} strokeDasharray="10 10" strokeWidth={5} />
      {[432, 568].map((x) => (
        <Circle key={x} cx={x} cy={894} r={12} fill={GOLD} stroke={colors.outline} strokeWidth={6} />
      ))}
    </>
  )
}

/** The body under the bib wears the tee, not the overalls. */
export const innerColor = teeColor
