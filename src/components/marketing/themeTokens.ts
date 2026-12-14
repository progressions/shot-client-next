import { Cinzel, Oswald, Source_Serif_4 } from "next/font/google"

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
  display: `${cinzelFont.style.fontFamily}, "Palatino Linotype", Georgia, serif`,
  action: `${oswaldFont.style.fontFamily}, "Impact", "Arial Narrow", sans-serif`,
  serif: `${sourceSerifFont.style.fontFamily}, Georgia, "Times New Roman", serif`,
} as const

export const EARTH_PALETTE = {
  obsidianUmber: "#120d09",
  smokedTimber: "#1a130d",
  kilnTerracotta: "#241911",
  agedLeather: "#2f2116",
  parchment: "#ead7b7",
  parchmentDark: "#d8be94",
  parchmentInk: "#23170d",
  boneInk: "#f6ecd9",
  sandstoneText: "#d2bfa1",
  mutedSepia: "#a48e6f",
  cinnabar: "#b8321e",
  cinnabarBright: "#d6452f",
  cinnabarDeep: "#842010",
  brass: "#d59a3f",
  brassLight: "#edc06b",
  brassDark: "#966821",
  brassBorder: "rgba(213, 154, 63, 0.36)",
  brassBorderStrong: "rgba(237, 192, 107, 0.62)",
  brassSubtle: "rgba(213, 154, 63, 0.14)",
  jadeSmoke: "#55947a",
} as const

/**
 * Subtle tactile paper & 35mm celluloid grain texture (inline SVG, zero network cost)
 */
export const FILM_GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.55'/%3E%3C/svg%3E")`

/**
 * Corner bracket decoration CSS helper for vintage poster / scroll frames
 */
export const brassCornerBracketsSx = {
  position: "relative",
  "&::before, &::after": {
    content: '""',
    position: "absolute",
    width: "16px",
    height: "16px",
    pointerEvents: "none",
    zIndex: 3,
  },
  "&::before": {
    top: 8,
    left: 8,
    borderTop: `2px solid ${EARTH_PALETTE.brass}`,
    borderLeft: `2px solid ${EARTH_PALETTE.brass}`,
  },
  "&::after": {
    bottom: 8,
    right: 8,
    borderBottom: `2px solid ${EARTH_PALETTE.brass}`,
    borderRight: `2px solid ${EARTH_PALETTE.brass}`,
  },
} as const
