"use client"

import { Box, Container, Typography, Grid, Stack } from "@mui/material"
import { styled } from "@mui/material/styles"
import {
  Bolt,
  DirectionsCarFilled,
  SportsKabaddi,
  TempleBuddhist,
  AutoFixHigh,
  Groups,
} from "@mui/icons-material"
import { EARTH_FONTS, EARTH_PALETTE } from "./themeTokens"

const MechanicsSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(11, 0),
  backgroundColor: EARTH_PALETTE.parchment,
  backgroundImage: `
    radial-gradient(circle at 15% 20%, rgba(213, 154, 63, 0.22) 0%, transparent 55%),
    radial-gradient(circle at 85% 80%, rgba(184, 50, 30, 0.12) 0%, transparent 55%),
    linear-gradient(180deg, #e7d2ae 0%, ${EARTH_PALETTE.parchment} 50%, #dfc69c 100%)
  `,
  color: EARTH_PALETTE.parchmentInk,
  borderTop: `3px solid ${EARTH_PALETTE.brassDark}`,
  borderBottom: `3px solid ${EARTH_PALETTE.brassDark}`,
  position: "relative",
}))

const ScrollLedgerCard = styled(Box)(({ theme }) => ({
  height: "100%",
  padding: theme.spacing(3.75),
  backgroundColor: "#f3e5cb",
  border: "1.5px solid #bfa074",
  boxShadow:
    "0 8px 22px rgba(35, 23, 13, 0.12), inset 0 0 0 3px rgba(243, 229, 203, 1), inset 0 0 0 4px rgba(150, 104, 33, 0.28)",
  borderRadius: "2px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  transition:
    "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
  "&:hover": {
    transform: "translateY(-4px)",
    borderColor: EARTH_PALETTE.cinnabar,
    boxShadow:
      "0 14px 30px rgba(35, 23, 13, 0.2), inset 0 0 0 3px rgba(243, 229, 203, 1), inset 0 0 0 4px rgba(184, 50, 30, 0.4)",
  },
}))

const WaxSealIcon = styled(Box)(() => ({
  width: 50,
  height: 50,
  borderRadius: "3px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: EARTH_PALETTE.cinnabar,
  color: EARTH_PALETTE.boneInk,
  border: `1.5px solid ${EARTH_PALETTE.brassLight}`,
  boxShadow: "0 4px 10px rgba(132, 32, 16, 0.35)",
}))

const features = [
  {
    reel: "REEL I",
    icon: <Bolt sx={{ fontSize: 26 }} />,
    title: "The Live Shot Counter",
    description:
      "Feng Shui fights move in cinematic 3-shot beats, not rigid turns. Track every hero, boss, interrupt, and 3-shot dodge in real time without losing momentum.",
    stamp: "Fast-Cut Initiative",
  },
  {
    reel: "REEL II",
    icon: <DirectionsCarFilled sx={{ fontSize: 26 }} />,
    title: "Breakneck Vehicle Chases",
    description:
      "Narrow the gap, sideswipe, or ram war-rigs off mountain switchbacks. Built-in chase points, squeal, crunch, and driver-versus-pursuer showdowns.",
    stamp: "Pursuit & Ramming",
  },
  {
    reel: "REEL III",
    icon: <SportsKabaddi sx={{ fontSize: 26 }} />,
    title: "Mook Hordes & Nemesis Bosses",
    description:
      "Sweep through dozens of nameless syndicate thugs with a single spinning kick, then burn Fortune dice when an ancient sorcerer steps from the smoke.",
    stamp: "Schticks & Fortune",
  },
  {
    reel: "REEL IV",
    icon: <TempleBuddhist sx={{ fontSize: 26 }} />,
    title: "Sites, Factions & Chi Lines",
    description:
      "Map sacred Feng Shui sites, rival secret societies, and cross-century conspiracies from the Ascended to the Eaters of the Lotus.",
    stamp: "Living World Chronicle",
  },
  {
    reel: "REEL V",
    icon: <AutoFixHigh sx={{ fontSize: 26 }} />,
    title: "Instant Archetypes & Cast",
    description:
      "Pick classic Feng Shui 2 archetypes—Killer, Martial Artist, Scrappy Kid, Supernatural Creature—or improvise fresh NPCs mid-session when players go off-script.",
    stamp: "Ready-to-Play Heroes",
  },
  {
    reel: "REEL VI",
    icon: <Groups sx={{ fontSize: 26 }} />,
    title: "Around the Table or Remote",
    description:
      "Hand players a clean mobile combat view at the dining table, or sync rolls and shot alerts straight into Discord for long-distance crews.",
    stamp: "Table & Discord Sync",
  },
]

export function FeatureShowcase() {
  return (
    <MechanicsSection>
      <Container maxWidth="lg">
        <Stack spacing={7}>
          {/* Editorial Parchment Header */}
          <Box textAlign="center" sx={{ maxWidth: "780px", mx: "auto" }}>
            <Typography
              component="p"
              sx={{
                fontFamily: EARTH_FONTS.action,
                fontSize: "0.86rem",
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: EARTH_PALETTE.cinnabar,
                mb: 1,
              }}
            >
              Choreographed for the Gamemaster&rsquo;s Screen
            </Typography>

            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontFamily: EARTH_FONTS.display,
                fontWeight: 900,
                fontSize: { xs: "2rem", sm: "2.7rem", md: "3.1rem" },
                lineHeight: 1.14,
                color: EARTH_PALETTE.parchmentInk,
                mb: 2,
              }}
            >
              Run the Table Like an Action Director
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontFamily: EARTH_FONTS.serif,
                fontWeight: 400,
                fontSize: { xs: "1.1rem", md: "1.24rem" },
                lineHeight: 1.6,
                color: "#4a3520",
              }}
            >
              When glass shatters and forty triad hatchet-men pour through the
              skylight, nobody wants to pause the movie for arithmetic. Chi War
              handles the crunch so you can describe the stunts.
            </Typography>
          </Box>

          <Grid container spacing={3.5}>
            {features.map(feature => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={feature.title}>
                <ScrollLedgerCard>
                  <Box>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2.5 }}
                    >
                      <WaxSealIcon>{feature.icon}</WaxSealIcon>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          letterSpacing: "0.2em",
                          color: "#7c5832",
                        }}
                      >
                        {feature.reel}
                      </Typography>
                    </Stack>

                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        fontFamily: EARTH_FONTS.display,
                        fontWeight: 800,
                        fontSize: "1.25rem",
                        color: EARTH_PALETTE.parchmentInk,
                        mb: 1.25,
                      }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: EARTH_FONTS.serif,
                        fontSize: "1.05rem",
                        lineHeight: 1.6,
                        color: "#3f2c1a",
                        mb: 3,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      pt: 1.5,
                      borderTop: "1px dashed rgba(124, 88, 50, 0.38)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: EARTH_FONTS.action,
                        fontWeight: 700,
                        fontSize: "0.78rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: EARTH_PALETTE.cinnabar,
                      }}
                    >
                      {feature.stamp}
                    </Typography>
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{
                        color: EARTH_PALETTE.brassDark,
                        fontSize: "0.8rem",
                      }}
                    >
                      &#10022;
                    </Box>
                  </Box>
                </ScrollLedgerCard>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </MechanicsSection>
  )
}
