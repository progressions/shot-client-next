"use client"

import { Box } from "@mui/material"
import {
  HeroSection,
  FeatureShowcase,
  ScreenshotGallery,
  JunctureShowcase,
  CallToAction,
} from "."
import { EARTH_PALETTE, FILM_GRAIN_BG } from "./themeTokens"

export function MarketingLanding() {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginTop: -2,
        overflowX: "hidden",
        backgroundColor: EARTH_PALETTE.obsidianUmber,
        color: EARTH_PALETTE.boneInk,
      }}
    >
      {/* Tactile 35mm celluloid & aged paper grain across all sections */}
      <Box
        aria-hidden="true"
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: FILM_GRAIN_BG,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
          opacity: 0.045,
          mixBlendMode: "overlay",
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
