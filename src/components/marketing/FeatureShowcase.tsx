"use client"

import { Box, Container, Typography, Grid, Stack } from "@mui/material"
import { EARTH_FONTS, AGED_PARCHMENT_SX, EARTH_PALETTE } from "./themeTokens"
import { SepiaCornerScroll } from "./HeroSection"

const TABLE_PILLARS = [
  {
    number: "01",
    anchorId: "shot-counter",
    title: "Live 3-Shot Initiative Counter",
    subtitle: "Real-Time Fight Tracking",
    description:
      "Feng Shui 2 brawls move in 3-shot cinematic beats, not rigid turns. Track Shot costs, interrupts, Swerve and Fortune rolls, multi-target mook sweeps, Wounds, Impairments, Boosts, and Marks of Death live in any browser.",
  },
  {
    number: "02",
    anchorId: "chases",
    title: "Full-Throttle Vehicle Chases",
    subtitle: "Pursuits, Ramming & Crunch",
    description:
      "Run high-speed chases alongside gunfire and kung fu. Track near and far positions, Narrow the Gap, sideswipes, Squeal, Handling, Frame, Crunch, Chase Points, and Condition Points without losing table momentum.",
  },
  {
    number: "03",
    anchorId: "archetypes",
    title: "Archetypes, Schticks & Factions",
    subtitle: "Characters, Sites & Campaign Tools",
    description:
      "Build heroes from Feng Shui 2 archetypes, import PDF character sheets, or spin up NPCs and villains. Manage Action Values, martial arts and gun schticks, weapons, chi sites, optional Notion sync, and Discord fight updates.",
  },
] as const

export function FeatureShowcase() {
  return (
    <Box
      sx={{
        px: { xs: 1.5, sm: 2.5, md: 4 },
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{ maxWidth: "1380px", mx: "auto" }}
      >
        {/* Upper Half of the Mounted Aged-Parchment Mechanics & Screens Broadsheet */}
        <Box
          sx={{
            px: { xs: "6px", sm: "10px" },
            pt: { xs: "6px", sm: "10px" },
            borderTopLeftRadius: "4px",
            borderTopRightRadius: "4px",
            backgroundColor: "rgba(22, 13, 7, 0.72)",
            borderTop: `2px solid ${EARTH_PALETTE.brassDark}`,
            borderLeft: `2px solid ${EARTH_PALETTE.brassDark}`,
            borderRight: `2px solid ${EARTH_PALETTE.brassDark}`,
            boxShadow: "0 -10px 34px rgba(0, 0, 0, 0.48)",
          }}
        >
          <Box
            sx={{
              ...AGED_PARCHMENT_SX,
              position: "relative",
              borderTopLeftRadius: "3px",
              borderTopRightRadius: "3px",
              px: { xs: "10px", sm: "14px" },
              pt: { xs: "10px", sm: "14px" },
            }}
          >
            <Box
              sx={{
                position: "relative",
                borderTop: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                borderLeft: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                borderRight: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                px: { xs: 2.5, sm: 4.5, md: 6 },
                pt: { xs: 4.5, md: 5.5 },
                pb: { xs: 4, md: 5 },
              }}
            >
              <SepiaCornerScroll corner="top-left" />
              <SepiaCornerScroll corner="top-right" />

              {/* Broadsheet Header */}
              <Box
                textAlign="center"
                sx={{ maxWidth: "820px", mx: "auto", mb: { xs: 4, md: 5 } }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: "0.84rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.cinnabarDeep,
                    mb: 0.75,
                  }}
                >
                  Built for Gamemasters &amp; Players in the Browser
                </Typography>

                <Typography
                  variant="h2"
                  component="h2"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: { xs: "1.85rem", sm: "2.4rem", md: "2.75rem" },
                    lineHeight: 1.1,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchmentInk,
                    mb: 1.5,
                  }}
                >
                  Built for Breakneck Table Action
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: EARTH_FONTS.serif,
                    fontSize: { xs: "1.05rem", md: "1.18rem" },
                    lineHeight: 1.58,
                    color: EARTH_PALETTE.parchmentMutedInk,
                  }}
                >
                  When forty triad hatchet-men crash through a teahouse
                  skylight, nobody wants to stall the scene for bookkeeping. Chi
                  War keeps the mechanics fast so your table stays focused on
                  the stunts.
                </Typography>
              </Box>

              {/* 01 / 02 / 03 Numbered Woodblock Ink Columns */}
              <Grid
                container
                spacing={{ xs: 3.5, md: 4 }}
                sx={{
                  pt: 3,
                  borderTop: `1.5px solid ${EARTH_PALETTE.sepiaRuleSoft}`,
                }}
              >
                {TABLE_PILLARS.map((pillar, idx) => (
                  <Grid
                    size={{ xs: 12, md: 4 }}
                    key={pillar.number}
                    id={pillar.anchorId}
                  >
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="flex-start"
                      sx={{
                        height: "100%",
                        pr: { md: idx < 2 ? 2 : 0 },
                        borderRight: {
                          xs: "none",
                          md:
                            idx < 2
                              ? `1px solid ${EARTH_PALETTE.sepiaRuleSoft}`
                              : "none",
                        },
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: { xs: "2.4rem", sm: "2.85rem" },
                          lineHeight: 0.95,
                          color: EARTH_PALETTE.cinnabar,
                          flexShrink: 0,
                        }}
                      >
                        {pillar.number}
                      </Typography>

                      <Box>
                        <Typography
                          variant="h5"
                          component="h3"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontWeight: 700,
                            fontSize: "1.18rem",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.parchmentInk,
                            mb: 0.25,
                          }}
                        >
                          {pillar.title}
                        </Typography>

                        <Typography
                          component="p"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontWeight: 600,
                            fontSize: "0.76rem",
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.sepiaRule,
                            mb: 1,
                          }}
                        >
                          {pillar.subtitle}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: EARTH_FONTS.serif,
                            fontSize: "1rem",
                            lineHeight: 1.56,
                            color: EARTH_PALETTE.parchmentMutedInk,
                          }}
                        >
                          {pillar.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
