"use client"

import {
  Box,
  Button,
  Container,
  Typography,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material"
import { styled } from "@mui/material/styles"
import Link from "next/link"
import Image from "next/image"
import { Login, LocalFireDepartment } from "@mui/icons-material"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  EARTH_FONTS,
  EARTH_PALETTE,
  brassCornerBracketsSx,
} from "./themeTokens"

const HeroStage = styled(Box)(({ theme }) => ({
  position: "relative",
  minHeight: "clamp(620px, 86vh, 860px)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  overflow: "hidden",
  backgroundColor: EARTH_PALETTE.obsidianUmber,
  borderBottom: `2px solid ${EARTH_PALETTE.brassBorderStrong}`,
  [theme.breakpoints.down("md")]: {
    minHeight: "clamp(580px, 82vh, 820px)",
  },
}))

const chopStampStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  padding: "6px 16px",
  backgroundColor: "rgba(132, 32, 16, 0.88)",
  border: `1.5px solid ${EARTH_PALETTE.brassLight}`,
  boxShadow:
    "0 4px 18px rgba(0, 0, 0, 0.65), inset 0 0 0 2px rgba(18, 13, 9, 0.55)",
  borderRadius: "2px",
}

const CinnabarButton = styled(Button)(({ theme }) => ({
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
    "0 10px 28px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 226, 173, 0.35)",
  transition: "transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    filter: "brightness(1.08)",
    background: `linear-gradient(180deg, ${EARTH_PALETTE.cinnabarBright} 0%, ${EARTH_PALETTE.cinnabar} 40%, ${EARTH_PALETTE.cinnabarDeep} 100%)`,
    boxShadow:
      "0 14px 32px rgba(184, 50, 30, 0.45), inset 0 1px 0 rgba(255, 226, 173, 0.5)",
  },
}))

const BrassOutlineButton = styled(Button)(({ theme }) => ({
  fontFamily: EARTH_FONTS.action,
  fontSize: "1.08rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  padding: theme.spacing(1.75, 3.75),
  borderRadius: "3px",
  color: EARTH_PALETTE.parchment,
  backgroundColor: "rgba(20, 14, 9, 0.82)",
  border: `1.5px solid ${EARTH_PALETTE.brass}`,
  boxShadow: "0 8px 22px rgba(0, 0, 0, 0.55)",
  transition: "all 0.2s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    backgroundColor: "rgba(47, 33, 22, 0.92)",
    borderColor: EARTH_PALETTE.brassLight,
    color: "#ffffff",
  },
}))

const GENRE_REEL = [
  "Wuxia Sorcery",
  "Hong Kong Gunplay",
  "Shaolin Kung Fu",
  "Noir Detective Pulp",
  "Wasteland Road War",
  "Time-Portal Heists",
]

export function HeroSection() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  return (
    <HeroStage>
      {/* Full-bleed oil-painted ensemble backdrop */}
      <Image
        src={MARKETING_IMAGES.assets.campaign}
        alt="Heroes and villains clashing across eras in the Chi War"
        fill
        style={{ objectFit: "cover", objectPosition: "center 28%" }}
        priority
        quality={90}
        unoptimized
      />

      {/* Warm torchlit umber & sepia vignette so art shines on edges and text pops cleanly */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 78% 72% at 50% 45%, rgba(18, 13, 9, 0.34) 0%, rgba(18, 13, 9, 0.72) 78%, rgba(18, 13, 9, 0.9) 100%),
            linear-gradient(180deg, rgba(18, 13, 9, 0.42) 0%, rgba(18, 13, 9, 0.14) 35%, rgba(18, 13, 9, 0.68) 82%, ${EARTH_PALETTE.obsidianUmber} 100%)
          `,
          zIndex: 1,
        }}
      />

      {/* Top ornamental film-strip rule */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          borderBottom: `1px solid ${EARTH_PALETTE.brassSubtle}`,
          backgroundColor: "rgba(18, 13, 9, 0.55)",
          py: 1,
          px: 3,
          textAlign: "center",
        }}
      >
        <Typography
          component="p"
          sx={{
            fontFamily: EARTH_FONTS.action,
            fontSize: "0.78rem",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: EARTH_PALETTE.brassLight,
          }}
        >
          A Companion Table for Robin D. Laws&rsquo; Feng Shui 2 Action Movie
          Roleplaying
        </Typography>
      </Box>

      {/* Center Movie-Poster Title Card */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          py: { xs: 6, md: 9 },
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            ...brassCornerBracketsSx,
            maxWidth: "880px",
            width: "100%",
            px: { xs: 2.5, sm: 5, md: 7 },
            py: { xs: 4, sm: 5.5, md: 6.5 },
            backgroundColor: "rgba(20, 14, 9, 0.62)",
            border: `1px solid ${EARTH_PALETTE.brassBorder}`,
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.72)",
            textAlign: "center",
          }}
        >
          {/* Cinnabar Chop Seal Eyebrow */}
          <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
            <Box sx={chopStampStyle}>
              <Typography
                component="span"
                sx={{
                  fontFamily: EARTH_FONTS.action,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: EARTH_PALETTE.boneInk,
                }}
              >
                Chi War &bull; Four Eras &bull; One Secret War
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontFamily: EARTH_FONTS.display,
              fontWeight: 900,
              fontSize: { xs: "2.35rem", sm: "3.35rem", md: "4.15rem" },
              lineHeight: 1.08,
              letterSpacing: "0.02em",
              color: EARTH_PALETTE.boneInk,
              textShadow:
                "0 4px 18px rgba(0, 0, 0, 0.95), 0 2px 4px rgba(0, 0, 0, 0.9)",
              mb: 2.5,
            }}
          >
            Kick Down the Doors{" "}
            <Box
              component="span"
              sx={{
                color: EARTH_PALETTE.brassLight,
                display: { xs: "inline", md: "block" },
              }}
            >
              of History.
            </Box>
          </Typography>

          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontFamily: EARTH_FONTS.serif,
              fontWeight: 400,
              fontSize: { xs: "1.12rem", sm: "1.3rem", md: "1.42rem" },
              lineHeight: 1.6,
              color: EARTH_PALETTE.parchment,
              maxWidth: "710px",
              mx: "auto",
              mb: 4.5,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)",
            }}
          >
            Leap from burning Shaolin rooftops into neon Hong Kong gunfights,
            sorcerous Tang Dynasty courts, and roaring wasteland convoys. Chi
            War keeps the Shot Counter flying so your table stays inside the
            movie.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2.5}
            alignItems="center"
            justifyContent="center"
            width="100%"
          >
            <Link
              href="/register"
              passHref
              style={{
                textDecoration: "none",
                width: isMobile ? "100%" : "auto",
              }}
            >
              <CinnabarButton
                variant="contained"
                size="large"
                startIcon={<LocalFireDepartment />}
                fullWidth={isMobile}
              >
                Roll for Initiative
              </CinnabarButton>
            </Link>

            <Link
              href="/login"
              passHref
              style={{
                textDecoration: "none",
                width: isMobile ? "100%" : "auto",
              }}
            >
              <BrassOutlineButton
                variant="outlined"
                size="large"
                startIcon={<Login />}
                fullWidth={isMobile}
              >
                Return to Your Table
              </BrassOutlineButton>
            </Link>
          </Stack>

          <Typography
            variant="body2"
            sx={{
              mt: 3.5,
              fontFamily: EARTH_FONTS.serif,
              fontStyle: "italic",
              fontSize: "0.98rem",
              color: EARTH_PALETTE.sandstoneText,
              textShadow: "0 2px 6px rgba(0,0,0,0.9)",
            }}
          >
            &ldquo;Forget grid squares and bookkeeping &mdash; stunt off the
            chandelier, rack the shotgun, and spend the Fortune die.&rdquo;
          </Typography>
        </Box>
      </Container>

      {/* Bottom Genre Marquee Band */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          backgroundColor: "rgba(26, 19, 13, 0.92)",
          borderTop: `1px solid ${EARTH_PALETTE.brassBorder}`,
          py: 1.75,
          px: 2,
        }}
      >
        <Container maxWidth="xl">
          <Stack
            direction="row"
            flexWrap="wrap"
            justifyContent="center"
            alignItems="center"
            useFlexGap
            spacing={{ xs: 1.5, md: 3 }}
          >
            {GENRE_REEL.map((genre, idx) => (
              <Stack
                key={genre}
                direction="row"
                spacing={{ xs: 1.5, md: 3 }}
                alignItems="center"
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontSize: { xs: "0.82rem", sm: "0.9rem" },
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchment,
                  }}
                >
                  {genre}
                </Typography>
                {idx < GENRE_REEL.length - 1 && (
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      color: EARTH_PALETTE.cinnabarBright,
                      fontSize: "0.75rem",
                    }}
                  >
                    &#9670;
                  </Box>
                )}
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>
    </HeroStage>
  )
}
