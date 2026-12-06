import React from 'react'
import { G, Path, Rect } from '../../primitives'
import { useTheme } from '../../themeContext'

// Survivor marks unlocked at later milestones (see the avatar catalog for the thresholds).

const PLASTER = { base: '#F2D3A0', shadow: '#DDB57E' }
const INK = '#3E4E86'
const PAINT = '#D9534F'

/** Two crossed plasters on the left cheek. */
export const Plaster = () => {
  const { colors } = useTheme()
  return (
    <G>
      {[-35, 35].map((a) => (
        <G key={a} transform={`rotate(${a} 334 676)`}>
          <Rect x={284} y={658} width={100} height={36} rx={14} fill={PLASTER.base} stroke={colors.outline} strokeWidth={8} />
          <Rect x={318} y={664} width={32} height={24} rx={6} fill={PLASTER.shadow} />
        </G>
      ))}
    </G>
  )
}

/** Two stripes under each eye. */
export const WarPaint = () => (
  <Path
    d="M292,654L372,654M300,684L364,684M628,654L708,654M636,684L700,684"
    fill="none"
    stroke={PAINT}
    strokeLinecap="round"
    strokeWidth={16}
  />
)

/** A stitched cut on the left cheek. */
export const Stitches = () => {
  const { colors, skin } = useTheme()
  return (
    <G>
      <Path d="M292,640Q340,664,392,706" fill="none" stroke={skin.shadow} strokeLinecap="round" strokeWidth={22} />
      <Path d="M292,640Q340,664,392,706" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={7} />
      <Path
        d="M306,632L300,662M330,644L322,674M354,658L344,686M376,676L364,702"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={7}
      />
    </G>
  )
}

const star = (() => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 30 : 13
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(660 + Math.cos(a) * r).toFixed(1)},${(668 + Math.sin(a) * r).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
})()

/** A small inked star under the right eye. */
export const StarTattoo = () => (
  <Path d={star} fill="none" stroke={INK} strokeLinejoin="round" strokeWidth={8} />
)
