import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Shaved sides (a light tint on the skin) and a centered crest of spikes, front view.
const SIDES =
  'M240,468C250,330 360,236 500,233C640,236 750,330 760,468Q720,380 640,356L360,356Q280,380 240,468Z'
const CREST =
  'M432,346L420,270Q382,240 362,190Q408,206 432,222Q414,150 424,96Q458,136 470,180Q480,110 500,50Q520,110 530,180Q542,136 576,96Q586,150 568,222Q592,206 638,190Q618,240 580,270L568,346Q500,330 432,346Z'
const CREST_SHADE = 'M432,346L420,270Q382,240 362,190Q408,206 432,222Q414,150 424,96Q458,136 470,180Q462,270 474,338Q450,340 432,346Z'
// Under a hat: only the strip at the front shows.
const STRIP = 'M432,346Q428,300 440,264L560,264Q572,300 568,346Q500,330 432,346Z'

export const Front = ({ hairColor, hasHat }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  const crest = hasHat ? STRIP : CREST
  return (
    <>
      <Path d={SIDES} fill={base} opacity={0.4} />
      <Path d={crest} fill={base} />
      {!hasHat && <Path d={CREST_SHADE} fill={shadow} />}
      <Path d={crest} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      {!hasHat && <Path d="M512,120Q522,220 520,320" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.5} />}
    </>
  )
}
