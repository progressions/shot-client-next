// ImageKit CDN base URL
const IMAGEKIT_BASE = "https://ik.imagekit.io/nvqgwnjgv"

// Marketing image paths
export const MARKETING_IMAGES = {
  heroes: {
    background: "/images/marketing/heroes/hero-background.jpg",
  },
  screenshots: {
    dashboard: `${IMAGEKIT_BASE}/marketing/screenshots/chi-war-dashboard.png?tr=ar-16-9,c-at_max,fo-auto`,
    characterSheet: `${IMAGEKIT_BASE}/marketing/screenshots/chi-war-character-detail.png?tr=ar-16-9,c-at_max,fo-auto&v=2`,
    combat: `${IMAGEKIT_BASE}/marketing/screenshots/chi-war-fight-detail.png?tr=ar-16-9,c-at_max,fo-auto`,
    aiGeneration: `${IMAGEKIT_BASE}/marketing/screenshots/chi-war-ai-character-complete.png?tr=ar-16-9,c-at_max,fo-center`,
    fightsList: `${IMAGEKIT_BASE}/marketing/screenshots/chi-war-fights-list.png?tr=ar-16-9,c-at_max,fo-auto`,
  },
  junctures: {
    ancient: `${IMAGEKIT_BASE}/marketing/Ancient%20Juncture.png`,
    past: `${IMAGEKIT_BASE}/marketing/Past%20Juncture.png`,
    modern: `${IMAGEKIT_BASE}/marketing/Modern%20Juncture.png`,
    future: `${IMAGEKIT_BASE}/marketing/Future%20Juncture.png`,
    futureWasteland: `${IMAGEKIT_BASE}/marketing/Future%20Wasteland.png?updatedAt=1756431151496`,
    cyberpunk: `${IMAGEKIT_BASE}/marketing/Cyberpunk%20Future.png`,
    netherworld: `${IMAGEKIT_BASE}/marketing/Netherworld.png`,
  },
  assets: {
    logo: "/images/marketing/assets/chi-war-logo.svg",
    campaign: `${IMAGEKIT_BASE}/marketing/Campaign.png?updatedAt=1756431194135`,
    eatersOfTheLotus: `${IMAGEKIT_BASE}/marketing/screenshots/Eaters%20of%20the%20Lotus.png?updatedAt=1756432982466`,
  },
  ornaments: {
    chiWaxSeal: "/images/marketing/ornaments/chi-wax-seal.webp",
    shotDial: "/images/marketing/ornaments/shot-dial.webp",
    walnutTabletop: "/images/marketing/ornaments/walnut-tabletop.webp",
    agedParchment: "/images/marketing/ornaments/aged-parchment.webp",
  },
} as const
