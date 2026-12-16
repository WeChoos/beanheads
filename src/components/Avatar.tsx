import React from 'react'

import { colors } from '../theme'
import { ThemeContext } from '../themeContext'
import { Noop } from '../utils/Noop'

import { Base } from '../components/Base'

import { NormalEyebrows } from '../components/eyebrows/Normal'
import { LeftLoweredEyebrows } from '../components/eyebrows/LeftLoweredEyebrows'

import { Grin } from '../components/mouths/Grin'
import { SadMouth } from '../components/mouths/Sad'
import { Lips } from './mouths/Lips'
import { SmileOpen } from './mouths/SmileOpen'

import * as LongHair from '../components/hair/LongHair'
import * as BunHair from '../components/hair/BunHair'
import * as ShortHair from '../components/hair/ShortHair'
import * as PixieCut from '../components/hair/PixieCut'
import * as BaldingHair from '../components/hair/BaldingHair'
import * as BuzzCut from '../components/hair/BuzzCut'
import * as Afro from '../components/hair/Afro'
import * as BobCut from '../components/hair/BobCut'
import * as PonytailHair from '../components/hair/PonytailHair'
import * as MohawkHair from '../components/hair/MohawkHair'

import * as Beanie from '../components/hats/Beanie'
import * as Turban from '../components/hats/Turban'
import * as Bandana from '../components/hats/Bandana'
import * as Helmet from '../components/hats/Helmet'
import * as Crown from '../components/hats/Crown'
import * as Cap from '../components/hats/Cap'
import * as Pirate from '../components/hats/Pirate'
import * as Beret from '../components/hats/Beret'
import * as CowboyHat from '../components/hats/CowboyHat'
import * as TopHat from '../components/hats/TopHat'
import * as WitchHat from '../components/hats/WitchHat'
import * as ChefHat from '../components/hats/ChefHat'
import * as Headphones from '../components/hats/Headphones'
import * as FlowerCrown from '../components/hats/FlowerCrown'
import * as CatEars from '../components/hats/CatEars'
import { Mustache } from './facialHair/Mustache'
import { Goatee } from './facialHair/Goatee'
import { LongBeard } from './facialHair/LongBeard'
import { BeautySpot, EyePatch, Freckles, Hoops, Studs } from './faceDetails/FaceDetails'
import * as CurlyHair from '../components/hair/CurlyHair'
import * as LongWavyHair from '../components/hair/LongWavyHair'
import * as LocsHair from '../components/hair/LocsHair'
import * as BraidsHair from '../components/hair/BraidsHair'
import * as SpaceBunsHair from '../components/hair/SpaceBunsHair'
import * as ManBunHair from '../components/hair/ManBunHair'
import * as UndercutHair from '../components/hair/UndercutHair'
import * as CornrowsHair from '../components/hair/CornrowsHair'
import * as SidePartHair from '../components/hair/SidePartHair'
import * as QuiffHair from '../components/hair/QuiffHair'
import * as FadeHair from '../components/hair/FadeHair'
import * as SpikyHair from '../components/hair/SpikyHair'
import * as SlickedBackHair from '../components/hair/SlickedBackHair'
import * as CurtainsHair from '../components/hair/CurtainsHair'

import { Scar } from './marks/Scar'
import { Plaster, Stitches, StarTattoo, WarPaint } from './marks/MilestoneMarks'
import { Cat, Parrot } from './pets/Pets'
import { GoldFrame, HollyFrame, InkFrame, PumpkinsFrame, RainbowFrame, SilverFrame, StarsFrame, WavesFrame } from './Frame'
import {
  FlowerGraphic,
  HeartGraphic,
  LightningGraphic,
  MoonGraphic,
  PumpkinGraphic,
  SkullGraphic,
  SnowflakeGraphic,
  StarGraphic,
  SunGraphic,
} from './clothingGraphic/Motifs'

import * as Chest from '../components/bodies/Chest'
import * as Breasts from '../components/bodies/Breasts'

import { MediumBeard } from './facialHair/MediumBeard'

import { HappyEyes } from './eyes/HappyEyes'
import { NormalEyes } from '../components/eyes/NormalEyes'
import { LeftTwitchEyes } from '../components/eyes/LeftTwitchEyes'

import { Shirt } from './clothing/Shirt'
import { ContentEyes } from './eyes/ContentEyes'
import { SeriousEyebrows } from './eyebrows/SeriousEyebrows'
import { RoundGlasses } from './accessories/RoundGlasses'
import { SquareGlasses } from './accessories/SquareGlasses'
import { AngryEyebrows } from './eyebrows/AngryEyebrows'
import { StubbleBeard } from './facialHair/Stubble'
import * as Dress from './clothing/Dress'

import { SquintEyes } from './eyes/SquintEyes'
import { ConcernedEyebrows } from './eyebrows/ConcernedEyebrows'
import { Shades } from './accessories/Shades'
import { TankTop } from './clothing/TankTop'
import { SimpleEyes } from './eyes/SimpleEyes'
import { DizzyEyes } from './eyes/DizzyEyes'
import { WinkEyes } from './eyes/Wink'
import { HeartEyes } from './eyes/HeartEyes'
import { OpenMouth } from './mouths/OpenMouth'
import { SeriousMouth } from './mouths/SeriousMouth'
import { TinyGlasses } from './accessories/TinyGlasses'
import { VNeck } from './clothing/VNeck'
import { Tongue } from './mouths/Tongue'
import { DressShirt } from './clothing/DressShirt'
import * as Hoodie from './clothing/Hoodie'
import * as Sweater from './clothing/Sweater'
import * as Jacket from './clothing/Jacket'
import * as Overalls from './clothing/Overalls'

export const eyesMap = {
  normal: NormalEyes,
  leftTwitch: LeftTwitchEyes,
  happy: HappyEyes,
  content: ContentEyes,
  squint: SquintEyes,
  simple: SimpleEyes,
  dizzy: DizzyEyes,
  wink: WinkEyes,
  heart: HeartEyes,
}

export const eyebrowsMap = {
  raised: NormalEyebrows,
  leftLowered: LeftLoweredEyebrows,
  serious: SeriousEyebrows,
  angry: AngryEyebrows,
  concerned: ConcernedEyebrows,
}

export const mouthsMap = {
  grin: Grin,
  sad: SadMouth,
  openSmile: SmileOpen,
  lips: Lips,
  open: OpenMouth,
  serious: SeriousMouth,
  tongue: Tongue,
}

export const hairMap = {
  none: { Front: Noop, Back: Noop },
  long: LongHair,
  bun: BunHair,
  short: ShortHair,
  pixie: PixieCut,
  balding: BaldingHair,
  buzz: BuzzCut,
  afro: Afro,
  bob: BobCut,
  ponytail: PonytailHair,
  mohawk: MohawkHair,
  curly: CurlyHair,
  longWavy: LongWavyHair,
  braids: BraidsHair,
  locs: LocsHair,
  undercut: UndercutHair,
  spaceBuns: SpaceBunsHair,
  manBun: ManBunHair,
  cornrows: CornrowsHair,
  sidePart: SidePartHair,
  quiff: QuiffHair,
  fade: FadeHair,
  spiky: SpikyHair,
  slickedBack: SlickedBackHair,
  curtains: CurtainsHair,
}

export const facialHairMap = {
  none: Noop,
  stubble: StubbleBeard,
  mediumBeard: MediumBeard,
  mustache: Mustache,
  goatee: Goatee,
  longBeard: LongBeard,
}

export const clothingMap = {
  shirt: { Back: Shirt, Front: Noop },
  dressShirt: { Back: DressShirt, Front: Noop },
  vneck: { Back: VNeck, Front: Noop },
  tankTop: { Back: TankTop, Front: Noop },
  dress: Dress,
  hoodie: Hoodie,
  sweater: Sweater,
  jacket: Jacket,
  overalls: Overalls,
}

export const accessoryMap = {
  none: Noop,
  roundGlasses: RoundGlasses,
  squareGlasses: SquareGlasses,
  tinyGlasses: TinyGlasses,
  shades: Shades,
}

/** Hats a random avatar may pick: the original set only. */
const randomHatMap = {
  none: { Front: Noop, Back: Noop },
  beanie: Beanie,
  turban: Turban,
}

export const hatMap = {
  ...randomHatMap,
  bandana: Bandana,
  helmet: Helmet,
  crown: Crown,
  cap: Cap,
  pirate: Pirate,
  beret: Beret,
  cowboy: CowboyHat,
  topHat: TopHat,
  witch: WitchHat,
  chef: ChefHat,
  headphones: Headphones,
  flowerCrown: FlowerCrown,
  catEars: CatEars,
}

/** Survivor marks drawn on the face. Never picked at random. */
export const markMap = {
  none: Noop,
  scar: Scar,
  plaster: Plaster,
  warPaint: WarPaint,
  stitches: Stitches,
  starTattoo: StarTattoo,
}

/** Frames around the avatar circle. Never picked at random. */
export const frameMap = {
  none: Noop,
  gold: GoldFrame,
  silver: SilverFrame,
  ink: InkFrame,
  stars: StarsFrame,
  rainbow: RainbowFrame,
  pumpkins: PumpkinsFrame,
  holly: HollyFrame,
  waves: WavesFrame,
}

/** Shoulder pets. Never picked at random. */
export const petMap = {
  none: Noop,
  cat: Cat,
  parrot: Parrot,
}

export type BackgroundType = 'none' | keyof typeof colors.backgrounds

/** Shirt motifs (t-shirt, v-neck, tank top, shirt, hoodie, sweater). Never picked at random. */
export const graphicMap = {
  none: Noop,
  star: StarGraphic,
  heart: HeartGraphic,
  flower: FlowerGraphic,
  moon: MoonGraphic,
  lightning: LightningGraphic,
  skull: SkullGraphic,
  pumpkin: PumpkinGraphic,
  snowflake: SnowflakeGraphic,
  sun: SunGraphic,
}

/** Second accessory slot, worn with glasses. Never picked at random. */
export const faceDetailMap = {
  none: Noop,
  freckles: Freckles,
  beautySpot: BeautySpot,
  studs: Studs,
  hoops: Hoops,
  eyePatch: EyePatch,
}

export const bodyMap = {
  male: Chest,
  female: Breasts,
}

function selectRandomKey<T extends {}>(object: T) {
  return (Object.keys(object) as Array<keyof typeof object>)[
    Math.floor(Math.random() * Object.keys(object).length)
  ]
}

export type HatType = keyof typeof hatMap
export type MarkType = keyof typeof markMap
export type FaceDetailType = keyof typeof faceDetailMap
export type GraphicType = keyof typeof graphicMap
export type FrameType = keyof typeof frameMap
export type PetType = keyof typeof petMap

export interface AvatarProps {
  skinTone?: keyof typeof colors.skin
  eyes?: keyof typeof eyesMap
  eyebrows?: keyof typeof eyebrowsMap
  mouth?: keyof typeof mouthsMap
  hair?: keyof typeof hairMap
  facialHair?: keyof typeof facialHairMap
  clothing?: keyof typeof clothingMap
  accessory?: keyof typeof accessoryMap
  hat?: HatType
  /** Face mark (survivor cosmetic). Defaults to 'none'. */
  mark?: MarkType
  /** Second accessory slot. Defaults to 'none'. */
  faceDetail?: FaceDetailType
  /** Shirt motif. Defaults to 'none'. */
  graphic?: GraphicType
  /** Background color behind the avatar. Defaults to 'none' (transparent, or circleColor in the circle). */
  background?: BackgroundType
  /** Frame around the avatar circle. Defaults to 'none'. */
  frame?: FrameType
  /** Pet on the shoulder. Defaults to 'none'. */
  pet?: PetType
  body?: keyof typeof bodyMap

  hairColor?: keyof typeof colors.hair
  clothingColor?: keyof typeof colors.clothing
  circleColor?: keyof typeof colors.bgColors
  lipColor?: keyof typeof colors.lipColors
  hatColor?: keyof typeof colors.clothing
  faceMaskColor?: keyof typeof colors.clothing

  /** SVG clip for circular avatar export; not a face covering. */
  mask?: boolean
  lashes?: boolean
}

export const Avatar = React.forwardRef<unknown, AvatarProps>(
  (
    {
      skinTone = selectRandomKey(colors.skin),
      eyes = selectRandomKey(eyesMap),
      eyebrows = selectRandomKey(eyebrowsMap),
      mouth = selectRandomKey(mouthsMap),
      hair = selectRandomKey(hairMap),
      facialHair = selectRandomKey(facialHairMap),
      clothing = selectRandomKey(clothingMap),
      accessory = selectRandomKey(accessoryMap),
      hat = selectRandomKey(randomHatMap),
      mark = 'none',
      faceDetail = 'none',
      graphic = 'none',
      background = 'none',
      frame = 'none',
      pet = 'none',
      body = selectRandomKey(bodyMap),

      hairColor = selectRandomKey(colors.hair),
      clothingColor = selectRandomKey(colors.clothing),
      circleColor = selectRandomKey(colors.bgColors),
      lipColor = selectRandomKey(colors.lipColors),
      hatColor = selectRandomKey(colors.clothing),
      faceMaskColor = selectRandomKey(colors.clothing),

      mask = true,
      lashes = Math.random() > 0.5,

      ...rest
    },
    ref,
  ) => {
    const skin = colors.skin[skinTone]

    const Eyes = eyesMap[eyes]
    const Eyebrows = eyebrowsMap[eyebrows]
    const Mouth = mouthsMap[mouth]
    const Hair = hairMap[hair]
    const FacialHair = facialHairMap[facialHair]
    const Clothing = clothingMap[clothing]
    const Accessory = accessoryMap[accessory]
    const Hat = hatMap[hat]
    const Mark = markMap[mark] || Noop
    const FaceDetail = faceDetailMap[faceDetail] || Noop
    const Graphic = graphicMap[graphic] || Noop
    const Frame = frameMap[frame] || Noop
    const Pet = petMap[pet] || Noop
    const backdrop =
      background !== 'none' ? colors.backgrounds[background] : undefined
    const Body = bodyMap[body]

    return (
      <ThemeContext.Provider value={{ colors, skin }}>
        <Base
          ref={ref}
          eyes={Eyes}
          eyebrows={Eyebrows}
          mouth={Mouth}
          hair={Hair}
          facialHair={FacialHair}
          clothing={Clothing}
          accessory={Accessory}
          graphic={Graphic}
          backdrop={backdrop}
          frame={Frame}
          pet={Pet}
          hat={Hat}
          mark={Mark}
          faceDetail={FaceDetail}
          body={Body}
          hatColor={hatColor}
          hairColor={hairColor}
          clothingColor={clothingColor}
          circleColor={circleColor}
          lipColor={lipColor}
          mask={mask}
          faceMask={false}
          faceMaskColor={faceMaskColor}
          lashes={lashes}
          {...rest}
        />
      </ThemeContext.Provider>
    )
  },
)
