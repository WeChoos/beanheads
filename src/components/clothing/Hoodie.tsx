import React from 'react'
import { Circle, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from './types'
import { Shirt } from './Shirt'

const hood =
  'M376,764C372,734,420,734,440,758C456,806,544,806,560,758C580,734,628,734,624,764C636,812,592,858,500,858C408,858,364,812,376,764Z'

export const Back = (props: ClothingProps) => <Shirt {...props} />

/** Hood around the neck, drawstrings and the front pocket, over the body. */
export const Front = ({ color }: ClothingProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.clothing[color]
  return (
    <>
      <Path d={hood} fill={shadow} />
      <Path d="M376,764C372,734,420,734,440,758C456,806,544,806,560,758C520,830,440,830,396,790Z" fill={base} opacity={0.5} />
      <Path d={hood} fill="none" stroke={colors.outline} strokeLinejoin="round" strokeWidth={12} />
      {[472, 528].map((x) => (
        <React.Fragment key={x}>
          <Path d={`M${x},846L${x + (x < 500 ? -4 : 4)},876`} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={8} />
          <Circle cx={x + (x < 500 ? -4 : 4)} cy={882} r={8} fill={colors.white} stroke={colors.outline} strokeWidth={6} />
        </React.Fragment>
      ))}
      <Path
        d="M410,962C470,950,530,950,590,962L612,1000L388,1000Z"
        fill={shadow}
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={10}
      />
    </>
  )
}
