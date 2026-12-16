import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'
import { arcPoints } from './shapes'

export const Back = Noop

// Short hair gelled up into spikes, with a spiky fringe.
const TIPS = arcPoints(500, 530, 342, 206, 334, 6)
const DIPS = arcPoints(500, 530, 302, 216.7, 323.3, 5)

const FRINGE =
  'L764,470L742,470Q732,384 690,352L652,370L620,334L572,356L540,320L496,348L462,318L420,352L384,326L346,360L310,352Q266,394 258,470Z'

function spikes(): string {
  let d = `M236,470L${TIPS[0][0]},${TIPS[0][1]}`
  for (let i = 0; i < DIPS.length; i++) {
    d += `L${DIPS[i][0]},${DIPS[i][1]}L${TIPS[i + 1][0]},${TIPS[i + 1][1]}`
  }
  // Fringe, right to left: points hanging over the forehead.
  return d + FRINGE
}

const HAIR = spikes()
// Under a hat the spikes are flattened: only the fringe shows.
const FLAT = `M236,470C226,330 340,214 500,214C660,214 776,330 764,470${FRINGE.slice(8)}`
const SHADE = `M236,470L${TIPS[0][0]},${TIPS[0][1]}L${DIPS[0][0]},${DIPS[0][1]}L${TIPS[1][0]},${TIPS[1][1]}L${DIPS[1][0]},${DIPS[1][1]}Q380,300 384,326L346,360L310,352Q266,394 258,470Z`

export const Front = ({ hairColor, hasHat }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  return (
    <>
      <Path d={hasHat ? FLAT : HAIR} fill={base} />
      {!hasHat && <Path d={SHADE} fill={shadow} />}
      <Path d={hasHat ? FLAT : HAIR} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      <Path d="M530,300L542,262M598,312L616,278M460,304L452,268" fill="none" stroke={shadow} strokeWidth={8} strokeLinecap="round" />
    </>
  )
}
