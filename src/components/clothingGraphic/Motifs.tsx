import React from 'react'
import { Circle, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'

// Shirt motifs, drawn centred on the chest (about 500,905). Our own shapes: they replaced
// the developer logos of the original Big Heads graphics.

const CX = 500
const CY = 905

const Outlined = ({ d, fill }: { d: string; fill: string }) => {
  const { colors } = useTheme()
  return <Path d={d} fill={fill} stroke={colors.outline} strokeLinejoin="round" strokeWidth={8} />
}

const star = (() => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 52 : 22
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(CX + Math.cos(a) * r).toFixed(1)},${(CY + 4 + Math.sin(a) * r).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
})()

export const StarGraphic = () => <Outlined d={star} fill="#F6C445" />

export const HeartGraphic = () => (
  <Outlined
    d={`M${CX},${CY + 44}C${CX - 70},${CY} ${CX - 56},${CY - 52} ${CX - 22},${CY - 50}C${CX - 8},${CY - 49} ${CX},${CY - 38} ${CX},${CY - 30}C${CX},${CY - 38} ${CX + 8},${CY - 49} ${CX + 22},${CY - 50}C${CX + 56},${CY - 52} ${CX + 70},${CY} ${CX},${CY + 44}Z`}
    fill="#E5555B"
  />
)

export const LightningGraphic = () => (
  <Outlined
    d={`M${CX + 14},${CY - 56}L${CX - 34},${CY + 6}L${CX - 2},${CY + 6}L${CX - 16},${CY + 56}L${CX + 36},${CY - 10}L${CX + 4},${CY - 10}Z`}
    fill="#F6C445"
  />
)

export const SkullGraphic = () => {
  const { colors } = useTheme()
  return (
    <G>
      <Outlined
        d={`M${CX - 40},${CY + 4}C${CX - 48},${CY - 40} ${CX - 22},${CY - 54} ${CX},${CY - 54}S${CX + 48},${CY - 40} ${CX + 40},${CY + 4}C${CX + 36},${CY + 18} ${CX + 26},${CY + 20} ${CX + 24},${CY + 30}L${CX + 24},${CY + 48}L${CX - 24},${CY + 48}L${CX - 24},${CY + 30}C${CX - 26},${CY + 20} ${CX - 36},${CY + 18} ${CX - 40},${CY + 4}Z`}
        fill={colors.white}
      />
      <Circle cx={CX - 17} cy={CY - 6} r={11} fill={colors.outline} />
      <Circle cx={CX + 17} cy={CY - 6} r={11} fill={colors.outline} />
      <Path d={`M${CX},${CY + 8}L${CX - 6},${CY + 20}L${CX + 6},${CY + 20}Z`} fill={colors.outline} />
      <Path d={`M${CX - 10},${CY + 34}L${CX - 10},${CY + 48}M${CX + 10},${CY + 34}L${CX + 10},${CY + 48}`} stroke={colors.outline} strokeWidth={6} />
    </G>
  )
}

export const FlowerGraphic = () => {
  const { colors } = useTheme()
  return (
    <G>
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const rad = (a * Math.PI) / 180
        return (
          <Circle
            key={a}
            cx={CX + Math.sin(rad) * 30}
            cy={CY - Math.cos(rad) * 30}
            r={22}
            fill="#EFA3C0"
            stroke={colors.outline}
            strokeWidth={7}
          />
        )
      })}
      <Circle cx={CX} cy={CY} r={18} fill="#F6C445" stroke={colors.outline} strokeWidth={7} />
    </G>
  )
}

export const MoonGraphic = () => (
  <Outlined
    d={`M${CX + 18},${CY - 52}C${CX - 34},${CY - 50} ${CX - 56},${CY + 18} ${CX - 14},${CY + 48}C${CX + 14},${CY + 66} ${CX + 50},${CY + 50} ${CX + 58},${CY + 22}C${CX + 20},${CY + 36} ${CX - 18},${CY + 6} ${CX - 2},${CY - 30}C${CX + 2},${CY - 40} ${CX + 10},${CY - 48} ${CX + 18},${CY - 52}Z`}
    fill="#F6E7A4"
  />
)
