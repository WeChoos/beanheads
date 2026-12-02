import React from 'react'
import { Circle, Ellipse, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'

import { Front as LongFront } from './LongHair'

// Two plaits hanging in front of the shoulders, over a close dome.
const DOME = 'M210,540A290,290 0 0 1 790,540L790,560L210,560Z'

const Plait = ({ x, base, shadow, outline, tie }: { x: number; base: string; shadow: string; outline: string; tie: string }) => {
  const links = []
  for (let i = 0; i < 7; i++) {
    const y = 500 + i * 44
    const tilt = i % 2 ? 18 : -18
    links.push(
      <Ellipse key={i} cx={x} cy={y} rx={34 - i * 1.5} ry={30} fill={i % 2 ? shadow : base} stroke={outline} strokeWidth={9} transform={`rotate(${tilt} ${x} ${y})`} />,
    )
  }
  return (
    <G>
      {links}
      <Path d={`M${x - 16},812L${x - 30},880Q${x},900 ${x + 30},880L${x + 16},812Z`} fill={base} stroke={outline} strokeWidth={9} strokeLinejoin="round" />
      <Circle cx={x} cy={806} r={16} fill={tie} stroke={outline} strokeWidth={8} />
    </G>
  )
}

export const Back = ({ hairColor }: HairProps) => {
  const { colors } = useTheme()
  const { shadow } = colors.hair[hairColor]
  return <Path d={DOME} fill={shadow} stroke={colors.outline} strokeWidth={12} />
}

export const Front = (props: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[props.hairColor]
  return (
    <>
      <LongFront {...props} />
      <Plait x={226} base={base} shadow={shadow} outline={colors.outline} tie={colors.clothing.red.base} />
      <Plait x={774} base={base} shadow={shadow} outline={colors.outline} tie={colors.clothing.red.base} />
    </>
  )
}

export const hatScale = 1.12
