"use client"

import { Box, Container, Typography, Stack } from "@mui/material"
import Image from "next/image"
import { imageKitLoader } from "@/lib/imageKitLoader"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  AGED_PARCHMENT_SX,
  EARTH_FONTS,
  EARTH_PALETTE,
  brassRivetSx,
} from "./themeTokens"
import { SepiaCornerScroll } from "./HeroSection"

const SCREENSHOT_FRAMES = [
  {
    plaque: "Live Combat Tracker",
    imageUrl: MARKETING_IMAGES.screenshots.combat,
    title: "Shot-by-Shot Fight Sequence",
    description:
      "Count down the active Shot, spend shots on attacks or dodges, and track Wounds, Impairments, and Marks of Death in real time.",
  },
  {
    plaque: "Character Sheet View",
    imageUrl: MARKETING_IMAGES.screenshots.characterSheet,
    title: "Action Values, Schticks & Weapons",
    description:
      "Keep Attack, Defense, Toughness, Speed, Fortune, martial arts schticks, and signature weapons readable at a glance.",
  },
  {
    plaque: "Campaign Dashboard",
    imageUrl: MARKETING_IMAGES.screenshots.dashboard,
    title: "Fights, Factions & Chi Sites",
    description:
      "Organize ongoing adventures, active encounters, parties, rival factions, and attuned Feng Shui sites across junctures.",
  },
  {
    plaque: "Character & NPC Builder",
    imageUrl: MARKETING_IMAGES.screenshots.aiGeneration,
    title: "Archetypes, Imports & Cast",
    description:
      "Create player characters from classic archetypes, import PDF sheets, or generate recurring NPCs and portraits for your campaign.",
  },
] as const

export function ScreenshotGallery() {
  return (
    <Box
      sx={{
        px: { xs: 1.5, sm: 2.5, md: 4 },
        pb: { xs: 4, md: 5.5 },
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{ maxWidth: "1380px", mx: "auto" }}
      >
        {/* Lower Half of the Mounted Aged-Parchment Broadsheet */}
        <Box
          sx={{
            px: { xs: "6px", sm: "10px" },
            pb: { xs: "6px", sm: "10px" },
            borderBottomLeftRadius: "4px",
            borderBottomRightRadius: "4px",
            backgroundColor: "rgba(22, 13, 7, 0.72)",
            borderBottom: `2px solid ${EARTH_PALETTE.brassDark}`,
            borderLeft: `2px solid ${EARTH_PALETTE.brassDark}`,
            borderRight: `2px solid ${EARTH_PALETTE.brassDark}`,
            boxShadow: "0 24px 52px rgba(0, 0, 0, 0.74)",
          }}
        >
          <Box
            sx={{
              ...AGED_PARCHMENT_SX,
              position: "relative",
              borderBottomLeftRadius: "3px",
              borderBottomRightRadius: "3px",
              px: { xs: "10px", sm: "14px" },
              pb: { xs: "10px", sm: "14px" },
            }}
          >
            <Box
              sx={{
                position: "relative",
                borderBottom: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                borderLeft: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                borderRight: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                px: { xs: 2, sm: 4.5, md: 6 },
                pt: { xs: 1, md: 1.5 },
                pb: { xs: 4.5, md: 5.5 },
              }}
            >
              <SepiaCornerScroll corner="bottom-left" />
              <SepiaCornerScroll corner="bottom-right" />

              {/* Divider Rule + Subheading */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ mb: 3.5 }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    flex: 1,
                    height: "1.5px",
                    backgroundColor: EARTH_PALETTE.sepiaRuleSoft,
                  }}
                />
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: { xs: "0.95rem", sm: "1.08rem" },
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchmentInk,
                  }}
                >
                  Inside the Live Web App
                </Typography>
                <Box
                  aria-hidden="true"
                  sx={{
                    flex: 1,
                    height: "1.5px",
                    backgroundColor: EARTH_PALETTE.sepiaRuleSoft,
                  }}
                />
              </Stack>

              {/* 2x2 Dark Walnut & Riveted Brass Tabletop Frames around Real App Screenshots */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: { xs: 3.5, md: 4 },
                }}
              >
                {SCREENSHOT_FRAMES.map(item => (
                  <Box
                    key={item.plaque}
                    sx={{
                      borderRadius: "4px",
                      p: "8px",
                      background: `linear-gradient(160deg, #3b2414 0%, #26160c 55%, #1b0f08 100%)`,
                      border: `2px solid ${EARTH_PALETTE.brass}`,
                      boxShadow: "0 14px 28px rgba(30, 18, 8, 0.36)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Top Walnut Title Bar with Brass Rivets */}
                    <Box
                      sx={{
                        px: 1.75,
                        py: 0.9,
                        mb: "6px",
                        backgroundColor: "rgba(18, 11, 6, 0.65)",
                        border: `1px solid ${EARTH_PALETTE.brassBorder}`,
                        borderRadius: "2px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box
                        component="span"
                        aria-hidden="true"
                        sx={brassRivetSx}
                      />
                      <Typography
                        component="h3"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: EARTH_PALETTE.boneInk,
                        }}
                      >
                        {item.plaque}
                      </Typography>
                      <Box
                        component="span"
                        aria-hidden="true"
                        sx={brassRivetSx}
                      />
                    </Box>

                    {/* Real 16:9 App Screenshot Viewport */}
                    <Box
                      sx={{
                        position: "relative",
                        aspectRatio: "16 / 9",
                        backgroundColor: "#0e0906",
                        border: `1.5px solid ${EARTH_PALETTE.brassDark}`,
                        borderRadius: "2px",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={item.imageUrl}
                        alt={`${item.plaque} — ${item.title}`}
                        fill
                        style={{
                          objectFit: "cover",
                          objectPosition: "center top",
                        }}
                        sizes="(max-width: 900px) 100vw, 48vw"
                        loading="eager"
                        loader={imageKitLoader}
                      />
                    </Box>

                    {/* Warm Caption Strip Inside the Walnut Frame */}
                    <Box
                      sx={{
                        px: 1.75,
                        pt: 1.5,
                        pb: 1,
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: "1.02rem",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: EARTH_PALETTE.brassBright,
                          mb: 0.35,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: EARTH_FONTS.serif,
                          fontSize: "0.95rem",
                          lineHeight: 1.48,
                          color: EARTH_PALETTE.sandstoneText,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
