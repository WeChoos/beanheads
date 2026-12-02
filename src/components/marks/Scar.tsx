import React from 'react'
import { Path } from '../../primitives'
import { useTheme } from '../../themeContext'

export const Scar = () => {
  const { colors, skin } = useTheme()

  return (
    <>
      <Path
        d="M616,714Q666,676,722,620"
        fill="none"
        stroke={skin.shadow}
        strokeLinecap="round"
        strokeWidth={26}
      />
      <Path
        d="M616,714Q666,676,722,620"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
      <Path
        d="M628,682L648,706M650,664L670,688M672,646L692,670M694,628L714,652"
        fill="none"
        stroke={colors.outline}
        strokeLinecap="round"
        strokeWidth={8}
      />
    </>
  )
}
