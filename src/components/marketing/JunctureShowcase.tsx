"use client"

import { Box, Container, Typography, Grid, Stack } from "@mui/material"
import { styled } from "@mui/material/styles"
import Image from "next/image"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  EARTH_FONTS,
  EARTH_PALETTE,
  brassCornerBracketsSx,
} from "./themeTokens"

const JunctureSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(11, 0),
  background: `linear-gradient(180deg, ${EARTH_PALETTE.obsidianUmber} 0%, ${EARTH_PALETTE.smokedTimber} 50%, ${EARTH_PALETTE.obsidianUmber} 100%)`,
  borderBottom: `1px solid ${EARTH_PALETTE.brassBorder}`,
  position: "relative",
}))

const PosterFolioCard = styled(Box)(() => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  overflow: "hidden",
  borderRadius: "3px",
  backgroundColor: EARTH_PALETTE.kilnTerracotta,
  border: `1px solid ${EARTH_PALETTE.brassBorder}`,
  boxShadow: "0 16px 38px rgba(0, 0, 0, 0.58)",
  transition:
    "transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease",
  "&:hover": {
    transform: "translateY(-6px)",
    borderColor: EARTH_PALETTE.brassLight,
    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.78)",
  },
}))

const StampTag = styled(Box)(() => ({
  display: "inline-block",
  padding: "3px 10px",
  borderRadius: "2px",
  backgroundColor: "rgba(18, 13, 9, 0.65)",
  border: `1px solid ${EARTH_PALETTE.brassBorder}`,
  fontFamily: EARTH_FONTS.action,
  fontSize: "0.75rem",
  fontWeight: 500,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: EARTH_PALETTE.parchment,
}))

const junctures = [
  {
    id: "ancient",
    year: "690 AD",
    genre: "Wuxia Sorcery & Palace Intrigue",
    title: "Tang Dynasty — Reign of the Lotus",
    description:
      "Under Empress Wu Zetian, court eunuchs weave green spirit-fire while flying swordsmen clash across lantern-lit temple eaves for control of ancient Feng Shui sites.",
    imageUrl: MARKETING_IMAGES.junctures.ancient,
    objectPosition: "center 45%",
    accent: EARTH_PALETTE.cinnabarBright,
    tags: [
      "Chi Sorcery",
      "Flying Swords",
      "Imperial Court",
      "Demons & Dragons",
    ],
  },
  {
    id: "past",
    year: "1850s",
    genre: "Classic Kung Fu & Colonial Powderkeg",
    title: "Late Qing — Way of the Iron Fist",
    description:
      "Foreign ironclads steam up misty rivers while Shaolin masters, secret triad brotherhoods, and wandering heroes defend sacred monasteries with bare knuckles and steel.",
    imageUrl: MARKETING_IMAGES.junctures.past,
    objectPosition: "center 32%",
    accent: EARTH_PALETTE.brassLight,
    tags: [
      "Shaolin Monks",
      "Secret Societies",
      "River Gunboats",
      " Kung Fu Duels",
    ],
  },
  {
    id: "modern",
    year: "PRESENT DAY",
    genre: "Heroic Bloodshed & Shadow Conspiracy",
    title: "Contemporary — Neon & Gunsmoke",
    description:
      "Trenchcoats, twin automatics, and screeching tires down rain-slick alleys. Masked syndicates and ruthless boardroom cabals wage hidden war beneath skyscraper glass.",
    imageUrl: MARKETING_IMAGES.junctures.modern,
    objectPosition: "center 28%",
    accent: EARTH_PALETTE.brass,
    tags: [
      "Two-Gun Stunts",
      "High-Speed Chases",
      "Undercover Cops",
      "Arcane Syndicates",
    ],
  },
  {
    id: "future",
    year: "2056 AD",
    genre: "Cyber-Simian Revolt & Post-Crash Pulp",
    title: "Dark Future — Fury of the Jammers",
    description:
      "Genetically uplifted cyber-apes and scrap-armored human Jammers blast through toppled arcologies to tear down tyrannical biomech overlords.",
    imageUrl: MARKETING_IMAGES.junctures.future,
    objectPosition: "center 22%",
    accent: EARTH_PALETTE.cinnabarBright,
    tags: ["Cyber-Apes", "Arcology Ruins", "Rebel Jammers", "ArcTech Blasters"],
  },
]

const crossroads = [
  {
    eyebrow: "THE LABYRINTH OUTSIDE TIME",
    title: "The Netherworld Portals",
    description:
      "Every era connects through shadowy subterranean gates. Step out of an 1850s teahouse brawl and kick open a door in 2056.",
    imageUrl: MARKETING_IMAGES.junctures.netherworld,
    objectPosition: "center 68%",
  },
  {
    eyebrow: "FULL-THROTTLE ROAD WAR",
    title: "The Scorched Badlands",
    description:
      "Leap between spiked war-rigs at eighty miles an hour while motorcycles, gunfire, and volcanic thunder shake the horizon.",
    imageUrl: MARKETING_IMAGES.junctures.futureWasteland,
    objectPosition: "center 26%",
  },
]

export function JunctureShowcase() {
  return (
    <JunctureSection>
      <Container maxWidth="lg">
        <Stack spacing={7}>
          {/* Section Header */}
          <Box textAlign="center" sx={{ maxWidth: "820px", mx: "auto" }}>
            <Typography
              component="p"
              sx={{
                fontFamily: EARTH_FONTS.action,
                fontSize: "0.88rem",
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: EARTH_PALETTE.cinnabarBright,
                mb: 1.25,
              }}
            >
              Time-Hopping Genre Mashup
            </Typography>

            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontFamily: EARTH_FONTS.display,
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.75rem", md: "3.15rem" },
                lineHeight: 1.15,
                color: EARTH_PALETTE.boneInk,
                mb: 2,
              }}
            >
              Every Action Movie Ever Made,{" "}
              <Box component="span" sx={{ color: EARTH_PALETTE.brassLight }}>
                Colliding at Once
              </Box>
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontFamily: EARTH_FONTS.serif,
                fontWeight: 400,
                fontSize: { xs: "1.08rem", md: "1.22rem" },
                lineHeight: 1.65,
                color: EARTH_PALETTE.sandstoneText,
              }}
            >
              A Maverick Cop, a Shaolin Monk, a Sorcerer, and a Wasteland Road
              Warrior walk into a firefight. Travel across the four junctures of
              history to claim the chi sites that shape reality itself.
            </Typography>
          </Box>

          {/* 4 Main Era Poster Folios */}
          <Grid container spacing={4}>
            {junctures.map(juncture => (
              <Grid size={{ xs: 12, md: 6 }} key={juncture.id}>
                <PosterFolioCard>
                  <Box
                    position="relative"
                    sx={{
                      aspectRatio: "16 / 10",
                      overflow: "hidden",
                      borderBottom: `2px solid ${EARTH_PALETTE.brassBorder}`,
                    }}
                  >
                    <Image
                      src={juncture.imageUrl}
                      alt={juncture.title}
                      fill
                      style={{
                        objectFit: "cover",
                        objectPosition: juncture.objectPosition,
                      }}
                      sizes="(max-width: 900px) 100vw, 50vw"
                      unoptimized
                    />

                    {/* Warm sepia bottom gradient for readable era stamp */}
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(18,13,9,0.12) 0%, rgba(18,13,9,0.2) 48%, rgba(26,18,11,0.95) 100%)",
                      }}
                    />

                    {/* Top-left Year Plaque */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        px: 1.75,
                        py: 0.5,
                        backgroundColor: "rgba(18, 13, 9, 0.88)",
                        border: `1.5px solid ${juncture.accent}`,
                        borderRadius: "2px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.6)",
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          letterSpacing: "0.16em",
                          color: EARTH_PALETTE.boneInk,
                        }}
                      >
                        {juncture.year}
                      </Typography>
                    </Box>

                    {/* Bottom Genre Subtitle inside frame */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 12,
                        left: 20,
                        right: 20,
                      }}
                    >
                      <Typography
                        component="p"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: EARTH_PALETTE.brassLight,
                        }}
                      >
                        {juncture.genre}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      p: { xs: 3, sm: 3.5 },
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h5"
                        component="h3"
                        sx={{
                          fontFamily: EARTH_FONTS.display,
                          fontWeight: 800,
                          fontSize: "1.35rem",
                          color: EARTH_PALETTE.boneInk,
                          mb: 1.25,
                        }}
                      >
                        {juncture.title}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: EARTH_FONTS.serif,
                          fontSize: "1.06rem",
                          lineHeight: 1.6,
                          color: EARTH_PALETTE.sandstoneText,
                          mb: 2.5,
                        }}
                      >
                        {juncture.description}
                      </Typography>
                    </Box>

                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      useFlexGap
                    >
                      {juncture.tags.map(tag => (
                        <StampTag key={tag}>{tag.trim()}</StampTag>
                      ))}
                    </Stack>
                  </Box>
                </PosterFolioCard>
              </Grid>
            ))}
          </Grid>

          {/* Crossroads Double-Bill: Netherworld & Wasteland */}
          <Box
            sx={{
              ...brassCornerBracketsSx,
              p: { xs: 2.5, sm: 3.5 },
              backgroundColor: EARTH_PALETTE.smokedTimber,
              border: `1px solid ${EARTH_PALETTE.brassBorder}`,
              borderRadius: "3px",
            }}
          >
            <Grid container spacing={3} alignItems="stretch">
              {crossroads.map(item => (
                <Grid size={{ xs: 12, md: 6 }} key={item.title}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2.5}
                    alignItems="stretch"
                    sx={{
                      height: "100%",
                      p: 2,
                      backgroundColor: "rgba(18, 13, 9, 0.55)",
                      border: `1px solid ${EARTH_PALETTE.brassSubtle}`,
                      borderRadius: "2px",
                    }}
                  >
                    <Box
                      position="relative"
                      sx={{
                        width: { xs: "100%", sm: 165 },
                        minHeight: { xs: 190, sm: 155 },
                        flexShrink: 0,
                        border: `1px solid ${EARTH_PALETTE.brassBorder}`,
                        borderRadius: "2px",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        style={{
                          objectFit: "cover",
                          objectPosition: item.objectPosition,
                        }}
                        sizes="220px"
                        unoptimized
                      />
                    </Box>

                    <Stack justifyContent="center" spacing={1}>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          letterSpacing: "0.18em",
                          color: EARTH_PALETTE.brassLight,
                        }}
                      >
                        {item.eyebrow}
                      </Typography>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontFamily: EARTH_FONTS.display,
                          fontWeight: 800,
                          fontSize: "1.18rem",
                          color: EARTH_PALETTE.boneInk,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: EARTH_FONTS.serif,
                          fontSize: "1rem",
                          lineHeight: 1.55,
                          color: EARTH_PALETTE.sandstoneText,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Stack>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Stack>
      </Container>
    </JunctureSection>
  )
}
