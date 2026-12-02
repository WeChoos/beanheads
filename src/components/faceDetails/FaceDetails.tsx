import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'

// Second accessory slot: details worn with (or without) glasses.
const GOLD = { base: '#F2C14E', shadow: '#D9A02B' }

const FRECKLES: ReadonlyArray<readonly [number, number, number]> = [
  [300, 640, 7], [328, 660, 6], [352, 638, 6], [318, 618, 5], [372, 662, 5], [292, 668, 5],
  [700, 640, 7], [672, 660, 6], [648, 638, 6], [682, 618, 5], [628, 662, 5], [708, 668, 5],
]

export const Freckles = () => {
  const { skin, colors } = useTheme()
  return (
    <G>
      {FRECKLES.map(([x, y, r]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={skin.shadow} stroke={colors.outline} strokeWidth={2} opacity={0.8} />
      ))}
    </G>
  )
}

export const BeautySpot = () => {
  const { colors } = useTheme()
  return <Circle cx={598} cy={690} r={9} fill={colors.outline} />
}

const Hoop = ({ x, outline }: { x: number; outline: string }) => (
  <>
    <Circle cx={x} cy={668} r={34} fill="none" stroke={outline} strokeWidth={20} />
    <Circle cx={x} cy={668} r={34} fill="none" stroke={GOLD.base} strokeWidth={9} />
    <Path d={`M${x - 20},${648}A28,28 0 0 1 ${x + 6},${636}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </>
)

export const Hoops = () => {
  const { colors } = useTheme()
  return (
    <>
      <Hoop x={250} outline={colors.outline} />
      <Hoop x={750} outline={colors.outline} />
    </>
  )
}

export const Studs = () => {
  const { colors } = useTheme()
  return (
    <>
      {[254, 746].map((x) => (
        <G key={x}>
          <Circle cx={x} cy={630} r={15} fill={GOLD.base} stroke={colors.outline} strokeWidth={7} />
          <Circle cx={x - 4} cy={625} r={4} fill="#fff" />
        </G>
      ))}
    </>
  )
}

export const EyePatch = () => {
  const { colors } = useTheme()
  return (
    <>
      <Path d="M240,470L760,410" fill="none" stroke={colors.outline} strokeWidth={14} strokeLinecap="round" />
      <Path
        d="M262,500C300,470 390,470 420,500C440,540 420,610 380,630C340,646 300,636 276,610C250,580 246,530 262,500Z"
        fill="#3a2a30"
        stroke={colors.outline}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <Path d="M300,510Q340,494 384,506" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
    </>
  )
}
