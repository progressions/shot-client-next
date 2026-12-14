"use client"

import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import { styled } from "@mui/material/styles"
import Link from "next/link"
import Image from "next/image"
import {
  LocalFireDepartment,
  Login,
  MenuBook,
  Explore,
} from "@mui/icons-material"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  EARTH_FONTS,
  EARTH_PALETTE,
  brassCornerBracketsSx,
} from "./themeTokens"

const FinaleStage = styled(Box)(({ theme }) => ({
  position: "relative",
  minHeight: "680px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  padding: theme.spacing(9, 2),
  backgroundColor: EARTH_PALETTE.obsidianUmber,
  borderTop: `2px solid ${EARTH_PALETTE.brassBorderStrong}`,
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(6, 2),
    minHeight: "auto",
  },
}))

const CinnabarCTA = styled(Button)(({ theme }) => ({
  fontFamily: EARTH_FONTS.action,
  fontSize: "1.12rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  padding: theme.spacing(1.75, 4.25),
  borderRadius: "3px",
  color: EARTH_PALETTE.boneInk,
  background: `linear-gradient(180deg, ${EARTH_PALETTE.cinnabarBright} 0%, ${EARTH_PALETTE.cinnabar} 55%, ${EARTH_PALETTE.cinnabarDeep} 100%)`,
  border: `1.5px solid ${EARTH_PALETTE.brassLight}`,
  boxShadow:
    "0 10px 28px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 226, 173, 0.35)",
  transition: "transform 0.2s ease, filter 0.2s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    filter: "brightness(1.08)",
    background: `linear-gradient(180deg, ${EARTH_PALETTE.cinnabarBright} 0%, ${EARTH_PALETTE.cinnabar} 40%, ${EARTH_PALETTE.cinnabarDeep} 100%)`,
  },
}))

const BrassSecondaryCTA = styled(Button)(({ theme }) => ({
  fontFamily: EARTH_FONTS.action,
  fontSize: "1.08rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  padding: theme.spacing(1.75, 3.75),
  borderRadius: "3px",
  color: EARTH_PALETTE.parchment,
  backgroundColor: "rgba(20, 14, 9, 0.85)",
  border: `1.5px solid ${EARTH_PALETTE.brass}`,
  "&:hover": {
    transform: "translateY(-2px)",
    backgroundColor: "rgba(47, 33, 22, 0.94)",
    borderColor: EARTH_PALETTE.brassLight,
    color: "#ffffff",
  },
}))

const tablePromises = [
  {
    icon: <Explore sx={{ fontSize: 28, color: EARTH_PALETTE.brassLight }} />,
    title: "Set the Scene in Minutes",
    description:
      "Spin up a campaign, drop in archetypal heroes and mooks, and start the first firefight right away.",
  },
  {
    icon: <MenuBook sx={{ fontSize: 28, color: EARTH_PALETTE.brassLight }} />,
    title: "True to Feng Shui 2",
    description:
      "Built specifically around Swerve rolls, Shot costs, Fortune, Marks of Death, and cross-juncture play.",
  },
]

export function CallToAction() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  return (
    <FinaleStage>
      <Image
        src={MARKETING_IMAGES.assets.eatersOfTheLotus}
        alt="Sorcerous palace of the Eaters of the Lotus"
        fill
        style={{ objectFit: "cover", objectPosition: "center 30%" }}
        quality={90}
        unoptimized
      />

      {/* Torchlit temple vignette */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 75% 70% at 50% 50%, rgba(20, 14, 9, 0.62) 0%, rgba(18, 13, 9, 0.92) 85%),
            linear-gradient(180deg, ${EARTH_PALETTE.obsidianUmber} 0%, rgba(18, 13, 9, 0.4) 20%, rgba(18, 13, 9, 0.72) 80%, ${EARTH_PALETTE.obsidianUmber} 100%)
          `,
          zIndex: 1,
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          sx={{
            ...brassCornerBracketsSx,
            p: { xs: 3.5, sm: 5.5, md: 6.5 },
            backgroundColor: "rgba(22, 15, 10, 0.84)",
            border: `1px solid ${EARTH_PALETTE.brassBorderStrong}`,
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.8)",
            textAlign: "center",
          }}
        >
          <Stack spacing={4} alignItems="center">
            <Box>
              <Typography
                component="p"
                sx={{
                  fontFamily: EARTH_FONTS.action,
                  fontSize: "0.84rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: EARTH_PALETTE.brassLight,
                  mb: 1.25,
                }}
              >
                The Portals Are Open
              </Typography>

              <Typography
                variant={isMobile ? "h4" : "h2"}
                component="h2"
                sx={{
                  fontFamily: EARTH_FONTS.display,
                  fontWeight: 900,
                  lineHeight: 1.14,
                  color: EARTH_PALETTE.boneInk,
                  textShadow: "0 4px 16px rgba(0,0,0,0.9)",
                  mb: 2,
                }}
              >
                Gather Your Crew.{" "}
                <Box component="span" sx={{ color: EARTH_PALETTE.brassLight }}>
                  Light the Fuse.
                </Box>
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontFamily: EARTH_FONTS.serif,
                  fontWeight: 400,
                  fontSize: { xs: "1.08rem", md: "1.22rem" },
                  lineHeight: 1.6,
                  color: EARTH_PALETTE.parchment,
                  maxWidth: 620,
                  mx: "auto",
                }}
              >
                The Eaters of the Lotus are marshaling sorcerers in 690 AD, the
                Architects are wiring skyscrapers in Hong Kong, and only your
                band of unlikely heroes stands in the way.
              </Typography>
            </Box>

            <Grid
              container
              spacing={3}
              sx={{
                py: 2.5,
                borderTop: `1px solid ${EARTH_PALETTE.brassBorder}`,
                borderBottom: `1px solid ${EARTH_PALETTE.brassBorder}`,
                textAlign: "left",
              }}
            >
              {tablePromises.map(promise => (
                <Grid size={{ xs: 12, sm: 6 }} key={promise.title}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        p: 1.25,
                        borderRadius: "2px",
                        backgroundColor: "rgba(184, 50, 30, 0.24)",
                        border: `1px solid ${EARTH_PALETTE.brassBorder}`,
                        display: "flex",
                      }}
                    >
                      {promise.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: EARTH_FONTS.display,
                          fontWeight: 800,
                          color: EARTH_PALETTE.boneInk,
                          mb: 0.5,
                        }}
                      >
                        {promise.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: EARTH_FONTS.serif,
                          fontSize: "0.98rem",
                          lineHeight: 1.5,
                          color: EARTH_PALETTE.sandstoneText,
                        }}
                      >
                        {promise.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
            </Grid>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2.5}
              width="100%"
              justifyContent="center"
            >
              <Link
                href="/register"
                passHref
                style={{
                  textDecoration: "none",
                  width: isMobile ? "100%" : "auto",
                }}
              >
                <CinnabarCTA
                  variant="contained"
                  size="large"
                  startIcon={<LocalFireDepartment />}
                  fullWidth={isMobile}
                >
                  Start a New Campaign
                </CinnabarCTA>
              </Link>

              <Link
                href="/login"
                passHref
                style={{
                  textDecoration: "none",
                  width: isMobile ? "100%" : "auto",
                }}
              >
                <BrassSecondaryCTA
                  variant="outlined"
                  size="large"
                  startIcon={<Login />}
                  fullWidth={isMobile}
                >
                  Sign In to Chi War
                </BrassSecondaryCTA>
              </Link>
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 1, sm: 3 }}
              alignItems="center"
              justifyContent="center"
            >
              {[
                { label: "Field Manual & Docs", href: "/documentation" },
                { label: "Support", href: "/support" },
                { label: "About Chi War", href: "/about" },
              ].map((nav, index) => (
                <Stack
                  key={nav.href}
                  direction="row"
                  spacing={3}
                  alignItems="center"
                >
                  <Link
                    href={nav.href}
                    passHref
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: EARTH_FONTS.action,
                        fontSize: "0.82rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: EARTH_PALETTE.sandstoneText,
                        transition: "color 0.15s ease",
                        "&:hover": { color: EARTH_PALETTE.brassLight },
                      }}
                    >
                      {nav.label}
                    </Typography>
                  </Link>
                  {!isMobile && index < 2 && (
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{
                        color: EARTH_PALETTE.brassDark,
                        fontSize: "0.7rem",
                      }}
                    >
                      &#9670;
                    </Box>
                  )}
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Box>
      </Container>
    </FinaleStage>
  )
}
