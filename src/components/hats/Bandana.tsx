import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { ClothingProps } from '../clothing/types'
import { HatProps } from './types'
import { Noop } from '../../utils/Noop'

const cloth =
  'M232,420C226,282,346,196,500,196S774,282,768,420C606,378,394,378,232,420Z'
const band =
  'M232,420C394,378,606,378,768,420L772,370C606,326,394,326,228,370Z'
const tails =
  'M770,372C820,388,860,420,884,470C860,476,836,470,812,452C826,492,820,524,800,548C780,516,764,470,758,420Z'
const knot = 'M748,352C770,336,806,346,812,372C818,400,794,420,766,414C742,408,734,372,748,352Z'

const dots: [number, number][] = [
  [420, 250],
  [560, 236],
  [660, 282],
  [340, 312],
  [480, 316],
  [610, 330],
  [700, 336],
  [290, 368],
]

export const Front = ({ color, scale = 1 }: ClothingProps & HatProps) => {
  const { colors } = useTheme()

  const { base, shadow } = colors.clothing[color]
  const dot = color === 'white' ? shadow : colors.white

  return (
    <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
      <Path d={tails} fill={shadow} />
      <Path
        d={tails}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={cloth} fill={base} />
      <Path
        d="M232,420C226,282,346,196,500,196C410,226,350,300,342,392C300,398,264,408,232,420Z"
        fill={shadow}
      />
      {dots.map(([cx, cy]) => (
        <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="11" fill={dot} />
      ))}
      <Path
        d={cloth}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={band} fill={base} />
      <Path
        d="M232,420C300,402,360,392,420,386L410,338C350,344,288,354,228,370Z"
        fill={shadow}
      />
      <Path
        d={band}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path d={knot} fill={base} />
      <Path
        d={knot}
        fill="none"
        stroke={colors.outline}
        strokeLinejoin="round"
        strokeWidth={12}
      />
      <Path
        d="M772,366C784,372,790,384,786,396"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
    </G>
  )
}

export const Back = Noop

/** Wardrobe hat: still drawn over hair styles that hide the base hats. */
export const wardrobe = true
