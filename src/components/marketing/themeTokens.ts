import { Cinzel, Oswald, Rye, Source_Serif_4 } from "next/font/google"
import { MARKETING_IMAGES } from "@/lib/marketingImages"

export const ryeFont = Rye({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
})

export const cinzelFont = Cinzel({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
})

export const oswaldFont = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
})

export const sourceSerifFont = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
})

export const EARTH_FONTS = {
  woodblock: `${ryeFont.style.fontFamily}, ${cinzelFont.style.fontFamily}, Georgia, serif`,
  display: `${cinzelFont.style.fontFamily}, "Palatino Linotype", Georgia, serif`,
  action: `${oswaldFont.style.fontFamily}, "Impact", "Arial Narrow", sans-serif`,
  serif: `${sourceSerifFont.style.fontFamily}, Georgia, "Times New Roman", serif`,
} as const

export const EARTH_PALETTE = {
  obsidianUmber: "#140d08",
  walnutDeep: "#1c120a",
  walnutMid: "#2c1b10",
  walnutFrame: "#352113",
  smokedTimber: "#1a120b",
  kilnTerracotta: "#241810",
  agedLeather: "#2f2014",
  parchment: "#ebdcc0",
  parchmentLight: "#f4ead4",
  parchmentDark: "#d4bd95",
  parchmentInk: "#26180c",
  parchmentMutedInk: "#4d3621",
  sepiaRule: "#593d23",
  sepiaRuleSoft: "rgba(89, 61, 35, 0.42)",
  boneInk: "#f7eedc",
  sandstoneText: "#dbc8aa",
  mutedSepia: "#a99272",
  cinnabar: "#b83822",
  cinnabarBright: "#cf462e",
  cinnabarDeep: "#842111",
  brass: "#c89545",
  brassLight: "#e5bc70",
  brassBright: "#f4d694",
  brassDark: "#7d5820",
  brassBorder: "rgba(200, 149, 69, 0.5)",
  brassBorderStrong: "rgba(229, 188, 112, 0.8)",
  brassSubtle: "rgba(200, 149, 69, 0.22)",
} as const

/**
 * Rich dark walnut tabletop surface backing all mounted parchment posters & stamp cards
 */
export const WALNUT_TABLETOP_SX = {
  backgroundColor: EARTH_PALETTE.walnutDeep,
  backgroundImage: `
    linear-gradient(180deg, rgba(18, 11, 6, 0.45) 0%, rgba(28, 17, 10, 0.22) 50%, rgba(16, 10, 6, 0.52) 100%),
    url("${MARKETING_IMAGES.ornaments.walnutTabletop}")
  `,
  backgroundSize: "100% 100%, 960px auto",
  backgroundRepeat: "no-repeat, repeat",
  backgroundPosition: "center, center top",
} as const

/**
 * Handmade aged rag-parchment surface for broadsheets, posters, and stamp cards
 */
export const AGED_PARCHMENT_SX = {
  backgroundColor: EARTH_PALETTE.parchment,
  backgroundImage: `
    radial-gradient(ellipse 92% 86% at 50% 50%, rgba(246, 236, 214, 0.42) 0%, rgba(212, 186, 142, 0.34) 100%),
    url("${MARKETING_IMAGES.ornaments.agedParchment}")
  `,
  backgroundSize: "100% 100%, cover",
  backgroundRepeat: "no-repeat, no-repeat",
  backgroundPosition: "center, center",
  color: EARTH_PALETTE.parchmentInk,
} as const

/**
 * Scalloped postage-stamp edge mask (punches perforations ONLY along the outer border, keeping interior 100% solid)
 */
export const STAMP_PERFORATION_SX = {
  backgroundColor: "#efe1c6",
  backgroundImage: `url("${MARKETING_IMAGES.ornaments.agedParchment}")`,
  backgroundSize: "cover",
  padding: "10px",
  WebkitMaskImage:
    "linear-gradient(#000 0 0), radial-gradient(circle at 9px 9px, transparent 4.2px, #000 4.8px)",
  WebkitMaskPosition: "0 0, -9px -9px",
  WebkitMaskSize: "100% 100%, 18px 18px",
  WebkitMaskOrigin: "content-box, border-box",
  WebkitMaskClip: "content-box, border-box",
  maskImage:
    "linear-gradient(#000 0 0), radial-gradient(circle at 9px 9px, transparent 4.2px, #000 4.8px)",
  maskPosition: "0 0, -9px -9px",
  maskSize: "100% 100%, 18px 18px",
  maskOrigin: "content-box, border-box",
  maskClip: "content-box, border-box",
} as const

/**
 * Subtle tactile paper & 35mm celluloid grain texture (inline SVG, zero network cost)
 */
export const FILM_GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.55'/%3E%3C/svg%3E")`

/**
 * Hammered brass rivet dot used on tabletop mounts, tabs, and walnut frames
 */
export const brassRivetSx = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  background: `radial-gradient(circle at 32% 32%, ${EARTH_PALETTE.brassBright} 0%, ${EARTH_PALETTE.brass} 55%, #4a3110 100%)`,
  boxShadow:
    "0 1px 2px rgba(0, 0, 0, 0.72), inset 0 0.5px 0 rgba(255, 255, 255, 0.45)",
  flexShrink: 0,
} as const

/**
 * Distressed vermilion woodblock CTA button style matching MA9KDJHHJ60RN
 */
export const woodblockRedStampSx = {
  position: "relative",
  backgroundColor: EARTH_PALETTE.cinnabar,
  backgroundImage: `
    radial-gradient(circle at 18% 25%, rgba(255, 232, 198, 0.1) 0%, transparent 42%),
    linear-gradient(180deg, #c64028 0%, #b3341e 55%, #992915 100%)
  `,
  color: EARTH_PALETTE.parchmentLight,
  border: `2.5px solid #8a2413`,
  borderRadius: "10px",
  boxShadow:
    "0 8px 18px rgba(38, 24, 12, 0.34), inset 0 0 0 3px #b83822, inset 0 0 0 4.5px rgba(244, 234, 212, 0.78)",
  transition: "transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    filter: "brightness(1.05)",
    backgroundColor: EARTH_PALETTE.cinnabarBright,
    boxShadow:
      "0 12px 24px rgba(38, 24, 12, 0.44), inset 0 0 0 3px #c64028, inset 0 0 0 4.5px rgba(244, 234, 212, 0.92)",
  },
} as const
