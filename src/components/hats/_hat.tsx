import React from 'react'
import { G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'

/** A filled shape with the house outline, the building block of the drawn hats. */
export const Shape = ({
  d,
  fill,
  stroke = true,
  width = 12,
}: {
  d: string
  fill: string
  stroke?: boolean
  width?: number
}) => {
  const { colors } = useTheme()
  return (
    <>
      <Path d={d} fill={fill} />
      {stroke ? (
        <Path
          d={d}
          fill="none"
          stroke={colors.outline}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth={width}
        />
      ) : null}
    </>
  )
}

export const Scaled = ({
  scale = 1,
  children,
}: {
  scale?: number
  children: React.ReactNode
}) => (
  <G style={{ transformOrigin: 'center' }} transform={`scale(${scale})`}>
    {children}
  </G>
)
