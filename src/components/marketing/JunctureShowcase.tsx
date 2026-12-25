"use client"

import { Box, Container, Typography, Grid, Stack } from "@mui/material"
import Image from "next/image"
import { imageKitLoader } from "@/lib/imageKitLoader"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  AGED_PARCHMENT_SX,
  EARTH_FONTS,
  EARTH_PALETTE,
  STAMP_PERFORATION_SX,
  brassRivetSx,
} from "./themeTokens"

const ERA_STAMPS = [
  {
    id: "ancient",
    eraTop: "690 AD",
    eraBottom: "Wuxia",
    title: "Tang Dynasty Sorcery",
    description:
      "Court eunuchs, flying swordsmen, and supernatural plots around imperial Feng Shui sites.",
    imageUrl: MARKETING_IMAGES.junctures.ancient,
    objectPosition: "center 40%",
    tilt: "-2.1deg",
  },
  {
    id: "past",
    eraTop: "1850s",
    eraBottom: "Shaolin",
    title: "Late Qing Kung Fu",
    description:
      "Martial masters, secret societies, and bare-knuckle duels amid river steamships and iron.",
    imageUrl: MARKETING_IMAGES.junctures.past,
    objectPosition: "center 30%",
    tilt: "1.6deg",
  },
  {
    id: "modern",
    eraTop: "Modern",
    eraBottom: "Gunplay",
    title: "Neon & Two-Gun Stunts",
    description:
      "Trenchcoats, screeching tires, and undercover shootouts against syndicate conspiracies.",
    imageUrl: MARKETING_IMAGES.junctures.modern,
    objectPosition: "center 26%",
    tilt: "-1.4deg",
  },
  {
    id: "future",
    eraTop: "2056",
    eraBottom: "Wasteland",
    title: "Cyber-Apes & War-Rigs",
    description:
      "Simian commandos, rebel Jammers, and armored highway convoys battling biomech tyrants.",
    imageUrl: MARKETING_IMAGES.junctures.future,
    objectPosition: "center 22%",
    tilt: "2deg",
  },
] as const

export function JunctureShowcase() {
  return (
    <Box
      id="eras"
      sx={{
        position: "relative",
        zIndex: 8,
        mt: { xs: 2.5, md: -5.25 },
        pb: { xs: 5, md: 6.5 },
        px: { xs: 1.5, sm: 2.5, md: 4 },
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{ maxWidth: "1360px", mx: "auto" }}
      >
        <Stack spacing={4.5}>
          {/* 4 Overlapping Tilted Perforated Postage-Stamp / Lobby Cards (matching MA9KDJHHJ60RN) */}
          <Grid container spacing={{ xs: 3, md: 2.75 }} alignItems="stretch">
            {ERA_STAMPS.map(stamp => (
              <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={stamp.id}>
                <Box
                  sx={{
                    height: "100%",
                    transform: { xs: "none", md: `rotate(${stamp.tilt})` },
                    filter: "drop-shadow(0 16px 26px rgba(0, 0, 0, 0.72))",
                    transition: "transform 0.25s ease, filter 0.25s ease",
                    "&:hover": {
                      transform: "rotate(0deg) translateY(-6px)",
                      filter: "drop-shadow(0 22px 32px rgba(0, 0, 0, 0.85))",
                    },
                  }}
                >
                  {/* Perforated Scalloped Stamp Sheet */}
                  <Box
                    sx={{
                      ...STAMP_PERFORATION_SX,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Inner Sepia-Ruled Lobby Card Frame */}
                    <Box
                      sx={{
                        border: `1.5px solid ${EARTH_PALETTE.sepiaRule}`,
                        p: "5px",
                        backgroundColor: "#f3e6cb",
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "16 / 10.5",
                          overflow: "hidden",
                          border: `1px solid ${EARTH_PALETTE.sepiaRuleSoft}`,
                          backgroundColor: EARTH_PALETTE.obsidianUmber,
                        }}
                      >
                        <Image
                          src={stamp.imageUrl}
                          alt={`${stamp.eraTop} ${stamp.eraBottom} — ${stamp.title}`}
                          fill
                          style={{
                            objectFit: "cover",
                            objectPosition: stamp.objectPosition,
                          }}
                          sizes="(max-width: 900px) 100vw, 25vw"
                          loading="eager"
                          loader={imageKitLoader}
                        />

                        {/* Top-Right Woodblock Era Stamp Badge (matching MA9KDJHHJ60RN) */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 8,
                            right: 8,
                            px: 1.15,
                            py: 0.45,
                            backgroundColor: "rgba(244, 234, 212, 0.92)",
                            border: `1.5px solid ${EARTH_PALETTE.sepiaRule}`,
                            borderRadius: "2px",
                            textAlign: "right",
                            boxShadow: "0 3px 8px rgba(18, 10, 4, 0.45)",
                          }}
                        >
                          <Typography
                            component="span"
                            sx={{
                              display: "block",
                              fontFamily: EARTH_FONTS.action,
                              fontWeight: 700,
                              fontSize: "0.86rem",
                              lineHeight: 1.05,
                              letterSpacing: "0.05em",
                              textTransform: "uppercase",
                              color: EARTH_PALETTE.parchmentInk,
                            }}
                          >
                            {stamp.eraTop}
                          </Typography>
                          <Typography
                            component="span"
                            sx={{
                              display: "block",
                              fontFamily: EARTH_FONTS.action,
                              fontWeight: 700,
                              fontSize: "0.78rem",
                              lineHeight: 1.05,
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                              color: EARTH_PALETTE.cinnabarDeep,
                            }}
                          >
                            {stamp.eraBottom}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Ink Caption Below Stamp Painting */}
                      <Box sx={{ pt: 1.35, px: 0.75, pb: 0.5, flexGrow: 1 }}>
                        <Typography
                          variant="subtitle1"
                          component="h3"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontWeight: 700,
                            fontSize: "1.02rem",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.parchmentInk,
                            mb: 0.4,
                          }}
                        >
                          {stamp.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: EARTH_FONTS.serif,
                            fontSize: "0.94rem",
                            lineHeight: 1.44,
                            color: EARTH_PALETTE.parchmentMutedInk,
                          }}
                        >
                          {stamp.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Netherworld Crossroads Strip Mounted on the Walnut Tabletop */}
          <Box
            id="netherworld"
            sx={{
              ...AGED_PARCHMENT_SX,
              position: "relative",
              maxWidth: "1120px",
              mx: "auto",
              width: "100%",
              p: { xs: 2, sm: 2.5 },
              borderRadius: "3px",
              border: `2px solid ${EARTH_PALETTE.brass}`,
              boxShadow:
                "0 16px 36px rgba(0, 0, 0, 0.7), inset 0 0 0 2px rgba(89, 61, 35, 0.35)",
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 2, md: 3 }}
              alignItems="center"
            >
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "100%", md: 220 },
                  height: { xs: 165, md: 124 },
                  flexShrink: 0,
                  border: `1.5px solid ${EARTH_PALETTE.sepiaRule}`,
                  borderRadius: "2px",
                  overflow: "hidden",
                  backgroundColor: EARTH_PALETTE.obsidianUmber,
                }}
              >
                <Image
                  src={MARKETING_IMAGES.junctures.netherworld}
                  alt="Subterranean portals of the Netherworld connecting every juncture"
                  fill
                  style={{
                    objectFit: "cover",
                    objectPosition: "center 64%",
                    filter: "brightness(1.85) contrast(1.08) saturate(1.2)",
                  }}
                  sizes="(max-width: 900px) 100vw, 220px"
                  loading="eager"
                  loader={imageKitLoader}
                />
              </Box>

              <Box sx={{ flexGrow: 1 }}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 0.5 }}
                >
                  <Box component="span" aria-hidden="true" sx={brassRivetSx} />
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: EARTH_FONTS.action,
                      fontWeight: 700,
                      fontSize: "0.78rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: EARTH_PALETTE.cinnabarDeep,
                    }}
                  >
                    Cross-Era Campaign Hub
                  </Typography>
                </Stack>

                <Typography
                  variant="h5"
                  component="h2"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: { xs: "1.2rem", sm: "1.38rem" },
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchmentInk,
                    mb: 0.4,
                  }}
                >
                  Four Junctures Linked Through the Netherworld
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: EARTH_FONTS.serif,
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    color: EARTH_PALETTE.parchmentMutedInk,
                  }}
                >
                  Track junctures, rival secret societies, parties, and attuned
                  Feng Shui sites in one campaign—when your crew kicks open a
                  portal from an 1850s teahouse into 2056, every character,
                  faction, and location travels with them.
                </Typography>
              </Box>

              {/* Crimson Chi Wax Seal Accent */}
              <Box
                aria-hidden="true"
                sx={{
                  display: { xs: "none", sm: "block" },
                  position: "relative",
                  width: 68,
                  height: 68,
                  flexShrink: 0,
                  transform: "rotate(-6deg)",
                  filter: "drop-shadow(0 5px 10px rgba(38, 24, 12, 0.45))",
                }}
              >
                <Image
                  src={MARKETING_IMAGES.ornaments.chiWaxSeal}
                  alt=""
                  fill
                  sizes="68px"
                  style={{ objectFit: "contain" }}
                />
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
