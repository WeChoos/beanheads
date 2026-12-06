import React from 'react'
import { Circle, Ellipse, G, Path } from '../../primitives'
import { useTheme } from '../../themeContext'

// Shoulder pets, sitting on the player's left shoulder (the viewer's right). Drawn over
// everything else, inside the avatar circle.

const CAT = { base: '#F0A05A', shadow: '#DC8A44', inner: '#F4A6B8' }
const PARROT = { base: '#5DBB63', shadow: '#47A04E', wing: '#3A8FCF', tail: '#D9534F', beak: '#F6C445' }

/** Pets are drawn small, then scaled up around the shoulder they sit on. */
const ON_SHOULDER = 'translate(660 780) scale(1.3) translate(-660 -780)'

export const Cat = () => {
  const { colors } = useTheme()
  const o = { stroke: colors.outline, strokeWidth: 10, strokeLinejoin: 'round' as const }
  return (
    <G transform={ON_SHOULDER}>
      <Path d="M624,770C590,780,580,830,612,846" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={30} />
      <Path d="M624,770C590,780,580,830,612,846" fill="none" stroke={CAT.base} strokeLinecap="round" strokeWidth={16} />
      <Ellipse cx={690} cy={772} rx={78} ry={44} fill={CAT.base} {...o} />
      <Path d="M650,742L660,766M682,734L688,760M714,736L712,762" fill="none" stroke={CAT.shadow} strokeLinecap="round" strokeWidth={10} />
      <Path d="M720,700L728,630L768,668Z" fill={CAT.base} {...o} />
      <Path d="M820,700L812,630L772,668Z" fill={CAT.base} {...o} />
      <Path d="M734,682L738,650L758,670Z M806,682L802,650L782,670Z" fill={CAT.inner} />
      <Circle cx={770} cy={712} r={54} fill={CAT.base} {...o} />
      <Path d="M752,664L756,684M770,660L770,682M788,664L784,684" fill="none" stroke={CAT.shadow} strokeLinecap="round" strokeWidth={8} />
      <Circle cx={750} cy={708} r={8} fill={colors.outline} />
      <Circle cx={790} cy={708} r={8} fill={colors.outline} />
      <Path d="M762,726L778,726L770,736Z" fill={CAT.inner} stroke={colors.outline} strokeWidth={5} strokeLinejoin="round" />
      <Path d="M770,736Q760,748,750,742M770,736Q780,748,790,742" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={5} />
      <Path d="M736,730L706,724M736,740L708,744M804,730L834,724M804,740L832,744" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={4} />
    </G>
  )
}

export const Parrot = () => {
  const { colors } = useTheme()
  const o = { stroke: colors.outline, strokeWidth: 10, strokeLinejoin: 'round' as const }
  return (
    <G transform={ON_SHOULDER}>
      <Path d="M690,760L664,850L700,846L716,770Z" fill={PARROT.tail} {...o} />
      <Path d="M670,764C650,700,690,620,742,626C792,632,800,700,770,746C752,772,700,780,670,764Z" fill={PARROT.base} {...o} />
      <Path d="M690,700C700,740,720,760,744,756C730,730,720,700,700,680Z" fill={PARROT.wing} {...o} />
      <Circle cx={752} cy={624} r={40} fill={PARROT.base} {...o} />
      <Path d="M786,612C816,612,826,644,806,662C800,646,792,640,780,642Z" fill={PARROT.beak} {...o} />
      <Circle cx={760} cy={612} r={12} fill={colors.white} stroke={colors.outline} strokeWidth={5} />
      <Circle cx={763} cy={612} r={6} fill={colors.outline} />
      <Path d="M680,770L672,786M700,774L696,790" fill="none" stroke={colors.outline} strokeLinecap="round" strokeWidth={8} />
    </G>
  )
}
