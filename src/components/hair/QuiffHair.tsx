import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'
import { HairProps } from './types'
import { Noop } from '../../utils/Noop'

export const Back = Noop

// Short sides and a tall front wave brushed up and forward (a quiff).
const HAIR =
  'M236,470C226,360 284,266 372,232C376,164 470,118 584,124C676,130 734,178 712,226C746,276 770,370 764,470L742,470Q730,380 660,346C590,322 470,328 400,346C322,366 276,410 262,470Z'
// Without the wave, under a hat.
const FLAT =
  'M236,470C226,340 340,222 500,222C660,222 774,340 764,470L742,470Q730,380 660,346C590,322 470,328 400,346C322,366 276,410 262,470Z'
const SHADE = 'M236,470C226,360 284,266 372,232C372,290 390,326 400,346C322,366 276,410 262,470Z'
const SHADE_FLAT = 'M236,470C226,340 340,222 500,222C420,250 386,300 400,346C322,366 276,410 262,470Z'

export const Front = ({ hairColor, hasHat }: HairProps) => {
  const { colors } = useTheme()
  const { base, shadow } = colors.hair[hairColor]
  const hair = hasHat ? FLAT : HAIR
  return (
    <>
      <Path d={hair} fill={base} />
      <Path d={hasHat ? SHADE_FLAT : SHADE} fill={shadow} />
      {!hasHat && <Path d="M712,226C690,250 640,262 596,250" fill="none" stroke={shadow} strokeWidth={14} strokeLinecap="round" />}
      <Path d={hair} fill="none" stroke={colors.outline} strokeWidth={12} strokeLinejoin="round" />
      {!hasHat && (
        <>
          <Path d="M412,290C420,220 490,180 586,186M470,318C480,262 540,232 640,236" fill="none" stroke={shadow} strokeWidth={8} strokeLinecap="round" />
          <Path d="M470,160Q540,140 630,150" fill="none" stroke={colors.white} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        </>
      )}
    </>
  )
}
