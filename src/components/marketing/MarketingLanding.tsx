"use client"

import { Box } from "@mui/material"
import {
  HeroSection,
  FeatureShowcase,
  ScreenshotGallery,
  JunctureShowcase,
  CallToAction,
} from "."
import { EARTH_PALETTE, FILM_GRAIN_BG, WALNUT_TABLETOP_SX } from "./themeTokens"

export function MarketingLanding() {
  return (
    <Box
      sx={{
        ...WALNUT_TABLETOP_SX,
        position: "relative",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginTop: -2,
        paddingBottom: { xs: 5, md: 7 },
        overflowX: "hidden",
        color: EARTH_PALETTE.boneInk,
      }}
    >
      {/* Subtle tactile aged paper & celluloid grain across all mounted sheets */}
      <Box
        aria-hidden="true"
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: FILM_GRAIN_BG,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
          opacity: 0.04,
          mixBlendMode: "multiply",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      <HeroSection />
      <JunctureShowcase />
      <FeatureShowcase />
      <ScreenshotGallery />
      <CallToAction />
    </Box>
  )
}
