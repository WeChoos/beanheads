import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'
import { Scaled } from './_hat'

const LEAF = { base: '#7DBE6B', shadow: '#5F9F50' }
const HEART = '#F6C445'

/** Flowers along the band: x, y, petal radius; the hat color paints every other flower. */
const FLOWERS: ReadonlyArray<readonly [number, number, number]> = [
  [282, 336, 30], [366, 282, 34], [500, 258, 40], [634, 282, 34], [718, 336, 30],
]

const Flower = ({ x, y, r, fill, outline }: { x: number; y: number; r: number; fill: string; outline: string }) => (
  <G>
    {[0, 72, 144, 216, 288].map((a) => {
      const rad = (a * Math.PI) / 180
      return (
        <Circle
          key={a}
          cx={x + Math.sin(rad) * r * 0.9}
          cy={y - Math.cos(rad) * r * 0.9}
          r={r * 0.62}
          fill={fill}
          stroke={outline}
          strokeWidth={8}
        />
      )
    })}
    <Circle cx={x} cy={y} r={r * 0.42} fill={HEART} stroke={outline} strokeWidth={8} />
  </G>
)

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()
  const { base } = colors.clothing[color]
  return (
    <Scaled scale={scale}>
      <Path
        d="M250,380C300,300,400,262,500,262S700,300,750,380"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={30}
      />
      <Path
        d="M250,380C300,300,400,262,500,262S700,300,750,380"
        fill="none"
        stroke={LEAF.shadow}
        strokeLinecap="round"
        strokeWidth={14}
      />
      {[[320, 316, -30], [436, 268, -12], [566, 268, 12], [682, 316, 30]].map(([x, y, a]) => (
        <Path
          key={x}
          d={`M${x},${y}c-30,-40 10,-70 40,-60c10,30 -10,60 -40,60Z`}
          transform={`rotate(${a} ${x} ${y})`}
          fill={LEAF.base}
          stroke={colors.outline}
          strokeWidth={8}
          strokeLinejoin="round"
        />
      ))}
      {FLOWERS.map(([x, y, r], i) => (
        <Flower key={x} x={x} y={y} r={r} fill={i % 2 === 0 ? base : colors.white} outline={colors.outline} />
      ))}
    </Scaled>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
