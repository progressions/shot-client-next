"use client"

import { Box, Container, Typography, Stack } from "@mui/material"
import { styled } from "@mui/material/styles"
import Image from "next/image"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import { EARTH_FONTS, EARTH_PALETTE } from "./themeTokens"

const StoryboardSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(11, 0),
  backgroundColor: EARTH_PALETTE.smokedTimber,
  backgroundImage: `linear-gradient(180deg, ${EARTH_PALETTE.obsidianUmber} 0%, ${EARTH_PALETTE.smokedTimber} 100%)`,
  borderBottom: `1px solid ${EARTH_PALETTE.brassBorder}`,
  position: "relative",
}))

const StoryboardFrame = styled(Box)(() => ({
  overflow: "hidden",
  borderRadius: "3px",
  backgroundColor: EARTH_PALETTE.kilnTerracotta,
  border: `1.5px solid ${EARTH_PALETTE.brassBorder}`,
  boxShadow: "0 18px 40px rgba(0, 0, 0, 0.65)",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.3s ease, border-color 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    borderColor: EARTH_PALETTE.brassLight,
  },
}))

const screenshots = [
  {
    scene: "SCENE 01 // LIVE FIGHT TRACKER",
    imageUrl: MARKETING_IMAGES.screenshots.combat,
    title: "The Shot Counter in Full Flight",
    description:
      "Watch initiative count down tick by tick as heroes spend shots, apply wounds and impairments, and trigger schticks mid-brawl.",
    notes: [
      "Shot-by-shot countdown",
      "Wounds & Marks of Death",
      "Multi-target attacks",
    ],
  },
  {
    scene: "SCENE 02 // HERO DOSSIER",
    imageUrl: MARKETING_IMAGES.screenshots.characterSheet,
    title: "Cinematic Character Sheets",
    description:
      "Action Values, Fortune pools, martial arts schticks, and signature weapons laid out cleanly for fast mid-fight reference.",
    notes: ["Action Values & Skills", "Schtick cards", "Signature arsenal"],
  },
  {
    scene: "SCENE 03 // THE WAR ROOM",
    imageUrl: MARKETING_IMAGES.screenshots.dashboard,
    title: "Campaign Command & Plot Web",
    description:
      "Keep active fights, rival factions, attuned Feng Shui sites, and your cast of PCs and villains one click away.",
    notes: ["Active encounters", "Parties & factions", "Cross-era sites"],
  },
  {
    scene: "SCENE 04 // CASTING CALL",
    imageUrl: MARKETING_IMAGES.screenshots.aiGeneration,
    title: "Improvised Allies & Foils",
    description:
      "Flesh out unexpected recurring rivals, portraits, and melodramatic hooks whenever the story swerves into a new juncture.",
    notes: ["Instant NPCs", "Portrait framing", "Melodramatic hooks"],
  },
]

export function ScreenshotGallery() {
  return (
    <StoryboardSection>
      <Container maxWidth="xl">
        <Stack spacing={7}>
          <Box textAlign="center" sx={{ maxWidth: "780px", mx: "auto" }}>
            <Typography
              component="p"
              sx={{
                fontFamily: EARTH_FONTS.action,
                fontSize: "0.86rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: EARTH_PALETTE.brassLight,
                mb: 1,
              }}
            >
              Inside the Screening Room
            </Typography>

            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontFamily: EARTH_FONTS.display,
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.7rem", md: "3.1rem" },
                lineHeight: 1.15,
                color: EARTH_PALETTE.boneInk,
                mb: 2,
              }}
            >
              Built for Fast Nights at the Table
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontFamily: EARTH_FONTS.serif,
                fontWeight: 400,
                fontSize: { xs: "1.08rem", md: "1.2rem" },
                lineHeight: 1.6,
                color: EARTH_PALETTE.sandstoneText,
              }}
            >
              Warm, legible dark-room screens designed to sit beside dice trays,
              character folios, and late-night tea.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 4,
            }}
          >
            {screenshots.map(item => (
              <StoryboardFrame key={item.scene}>
                {/* Film Slate Top Strip */}
                <Box
                  sx={{
                    px: 2.5,
                    py: 1,
                    backgroundColor: EARTH_PALETTE.obsidianUmber,
                    borderBottom: `1px solid ${EARTH_PALETTE.brassBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: EARTH_FONTS.action,
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      color: EARTH_PALETTE.brassLight,
                    }}
                  >
                    {item.scene}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.75,
                    }}
                  >
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: EARTH_PALETTE.cinnabarBright,
                      }}
                    />
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: EARTH_PALETTE.brass,
                      }}
                    />
                  </Box>
                </Box>

                {/* Screenshot Viewport */}
                <Box
                  position="relative"
                  sx={{
                    aspectRatio: "16 / 9",
                    backgroundColor: "#0c0906",
                    overflow: "hidden",
                    borderBottom: `1px solid ${EARTH_PALETTE.brassBorder}`,
                  }}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "center top",
                    }}
                    sizes="(max-width: 900px) 100vw, 50vw"
                    unoptimized
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      boxShadow: "inset 0 0 28px rgba(18, 13, 9, 0.55)",
                      pointerEvents: "none",
                    }}
                  />
                </Box>

                {/* Storyboard Caption */}
                <Box
                  sx={{
                    p: { xs: 3, sm: 3.5 },
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontFamily: EARTH_FONTS.display,
                      fontWeight: 800,
                      fontSize: "1.3rem",
                      color: EARTH_PALETTE.boneInk,
                      mb: 1,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: EARTH_FONTS.serif,
                      fontSize: "1.05rem",
                      lineHeight: 1.6,
                      color: EARTH_PALETTE.sandstoneText,
                      mb: 2.5,
                      flexGrow: 1,
                    }}
                  >
                    {item.description}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1.25}
                    flexWrap="wrap"
                    useFlexGap
                  >
                    {item.notes.map(note => (
                      <Box
                        key={note}
                        sx={{
                          px: 1.25,
                          py: 0.4,
                          backgroundColor: "rgba(18, 13, 9, 0.7)",
                          border: `1px solid ${EARTH_PALETTE.brassSubtle}`,
                          borderRadius: "2px",
                        }}
                      >
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontSize: "0.74rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.parchment,
                          }}
                        >
                          {note}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </StoryboardFrame>
            ))}
          </Box>
        </Stack>
      </Container>
    </StoryboardSection>
  )
}
