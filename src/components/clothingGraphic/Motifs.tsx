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

// Seasonal motifs (B44): sold only during their season, kept for good once bought.

/** Halloween: a carved pumpkin. */
export const PumpkinGraphic = () => {
  const { colors } = useTheme()
  return (
    <G>
      <Path
        d={`M${CX + 2},${CY - 40}C${CX + 4},${CY - 52} ${CX + 12},${CY - 60} ${CX + 22},${CY - 62}`}
        fill="none"
        stroke="#4F7A3A"
        strokeLinecap="round"
        strokeWidth={10}
      />
      <Outlined
        d={`M${CX},${CY - 40}C${CX + 30},${CY - 52} ${CX + 62},${CY - 36} ${CX + 62},${CY + 2}C${CX + 62},${CY + 40} ${CX + 30},${CY + 52} ${CX},${CY + 44}C${CX - 30},${CY + 52} ${CX - 62},${CY + 40} ${CX - 62},${CY + 2}C${CX - 62},${CY - 36} ${CX - 30},${CY - 52} ${CX},${CY - 40}Z`}
        fill="#F0A05A"
      />
      <Path
        d={`M${CX},${CY - 38}C${CX - 14},${CY - 18} ${CX - 14},${CY + 24} ${CX},${CY + 42}M${CX},${CY - 38}C${CX + 14},${CY - 18} ${CX + 14},${CY + 24} ${CX},${CY + 42}`}
        fill="none"
        stroke="#C9742F"
        strokeWidth={5}
      />
      <Path d={`M${CX - 32},${CY - 4}L${CX - 18},${CY - 20}L${CX - 8},${CY - 4}Z`} fill={colors.outline} />
      <Path d={`M${CX + 32},${CY - 4}L${CX + 18},${CY - 20}L${CX + 8},${CY - 4}Z`} fill={colors.outline} />
      <Path
        d={`M${CX - 34},${CY + 12}L${CX - 20},${CY + 26}L${CX - 8},${CY + 16}L${CX + 4},${CY + 28}L${CX + 16},${CY + 16}L${CX + 34},${CY + 12}C${CX + 26},${CY + 34} ${CX - 26},${CY + 34} ${CX - 34},${CY + 12}Z`}
        fill={colors.outline}
      />
    </G>
  )
}

/** Christmas: a six-branch snowflake. */
export const SnowflakeGraphic = () => {
  const { colors } = useTheme()
  const arm = (a: number) => {
    const rad = (a * Math.PI) / 180
    const at = (r: number, off = 0) => {
      const b = rad + off
      return `${(CX + Math.sin(b) * r).toFixed(1)},${(CY - Math.cos(b) * r).toFixed(1)}`
    }
    return `M${CX},${CY}L${at(54)}M${at(30)}L${at(42, 0.38)}M${at(30)}L${at(42, -0.38)}`
  }
  const d = [0, 60, 120, 180, 240, 300].map(arm).join('')
  return (
    <G>
      <Path d={d} fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={18} />
      <Path d={d} fill="none" stroke="#DDF0FA" strokeLinecap="round" strokeWidth={8} />
      <Circle cx={CX} cy={CY} r={10} fill="#DDF0FA" stroke={colors.outline} strokeWidth={6} />
    </G>
  )
}

/** Summer: a sun with rays. */
export const SunGraphic = () => {
  const { colors } = useTheme()
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 4) * i
    const p = (r: number, off: number) =>
      `${(CX + Math.cos(a + off) * r).toFixed(1)},${(CY + Math.sin(a + off) * r).toFixed(1)}`
    return `M${p(36, -0.22)}L${p(58, 0)}L${p(36, 0.22)}Z`
  }).join('')
  return (
    <G>
      <Path d={rays} fill="#F0A05A" stroke={colors.outline} strokeLinejoin="round" strokeWidth={7} />
      <Circle cx={CX} cy={CY} r={32} fill="#F6C445" stroke={colors.outline} strokeWidth={8} />
    </G>
  )
}
