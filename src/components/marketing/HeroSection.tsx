"use client"

import { Box, ButtonBase, Container, Typography, Stack } from "@mui/material"
import Link from "next/link"
import Image from "next/image"
import { imageKitLoader } from "@/lib/imageKitLoader"
import { MARKETING_IMAGES } from "@/lib/marketingImages"
import {
  AGED_PARCHMENT_SX,
  EARTH_FONTS,
  EARTH_PALETTE,
  brassRivetSx,
  woodblockRedStampSx,
} from "./themeTokens"

const POSTER_TABS = [
  { label: "The Eras", href: "#eras" },
  { label: "Shot Counter", href: "#shot-counter" },
  { label: "Archetypes", href: "#archetypes" },
  { label: "Netherworld", href: "#netherworld" },
  { label: "Log In", href: "/login" },
] as const

export function SepiaCornerScroll({
  corner,
}: {
  corner: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const rotation =
    corner === "top-left"
      ? "rotate(0deg)"
      : corner === "top-right"
        ? "rotate(90deg)"
        : corner === "bottom-right"
          ? "rotate(180deg)"
          : "rotate(270deg)"

  const pos = {
    ...(corner.includes("top") ? { top: 8 } : { bottom: 8 }),
    ...(corner.includes("left") ? { left: 8 } : { right: 8 }),
  }

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        ...pos,
        width: { xs: 34, sm: 46 },
        height: { xs: 34, sm: 46 },
        transform: rotation,
        pointerEvents: "none",
        zIndex: 6,
      }}
    >
      <svg viewBox="0 0 56 56" width="100%" height="100%" fill="none">
        <path
          d="M3 50V10C3 6.134 6.134 3 10 3H50"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="2"
        />
        <path
          d="M9 38V13C9 10.79 10.79 9 13 9H38"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="1.25"
        />
        <path
          d="M9 24C16 24 21 19 21 12C21 17.5 25.5 21 32 21C25 21 21 25 21 32"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14 14C17 17 17 21 14 23C11.5 24.5 9.5 22 11 19.5"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="6.5" cy="6.5" r="2.2" fill={EARTH_PALETTE.sepiaRule} />
      </svg>
    </Box>
  )
}

function CrestFlourish() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        width: { xs: 180, sm: 230 },
        height: 36,
        mx: "auto",
        mb: -0.5,
      }}
    >
      <svg viewBox="0 0 240 42" width="100%" height="100%" fill="none">
        <path
          d="M120 5C114 16 105 22 92 22C102 26 112 24 120 15C128 24 138 26 148 22C135 22 126 16 120 5Z"
          fill={EARTH_PALETTE.sepiaRule}
        />
        <path
          d="M18 33C46 33 58 19 78 21C92 22 96 31 86 34C78 36 72 30 77 26"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M222 33C194 33 182 19 162 21C148 22 144 31 154 34C162 36 168 30 163 26"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="120" cy="29" r="3" fill={EARTH_PALETTE.cinnabar} />
      </svg>
    </Box>
  )
}

function ArchedActionRibbon() {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 420,
        mx: "auto",
        mt: -1,
        mb: 0.75,
      }}
    >
      <svg
        viewBox="0 0 440 82"
        width="100%"
        height="auto"
        role="img"
        aria-label="Action Across Every Era"
      >
        <defs>
          <path id="chiWarRibbonArc" d="M 56 54 Q 220 22 384 54" fill="none" />
        </defs>

        {/* Left Swallowtail Ribbon Fold */}
        <path
          d="M18 66 L54 44 L62 72 L36 69 L28 77 L30 65 Z"
          fill="#dfcca8"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Right Swallowtail Ribbon Fold */}
        <path
          d="M422 66 L386 44 L378 72 L404 69 L412 77 L410 65 Z"
          fill="#dfcca8"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Main Arched Parchment Ribbon */}
        <path
          d="M46 34 Q 220 2 394 34 L384 65 Q 220 33 56 65 Z"
          fill="#f4e8cf"
          stroke={EARTH_PALETTE.sepiaRule}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M51 38 Q 220 7 389 38"
          stroke={EARTH_PALETTE.sepiaRuleSoft}
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M58 60 Q 220 29 382 60"
          stroke={EARTH_PALETTE.sepiaRuleSoft}
          strokeWidth="1"
          fill="none"
        />

        <text
          fill={EARTH_PALETTE.parchmentInk}
          style={{
            fontFamily: EARTH_FONTS.action,
            fontSize: "20.5px",
            fontWeight: 700,
            letterSpacing: "0.11em",
          }}
        >
          <textPath
            href="#chiWarRibbonArc"
            startOffset="50%"
            textAnchor="middle"
          >
            ACTION ACROSS EVERY ERA
          </textPath>
        </text>
      </svg>
    </Box>
  )
}

export function HeroSection() {
  return (
    <Box
      sx={{
        pt: { xs: 2, sm: 3, md: 3.5 },
        px: { xs: 1.5, sm: 2.5, md: 4 },
        position: "relative",
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{ maxWidth: "1380px", mx: "auto" }}
      >
        {/* Walnut Tabletop Corner Brass Brackets */}
        <Box
          sx={{
            position: "relative",
            p: { xs: "6px", sm: "10px" },
            borderRadius: "4px",
            backgroundColor: "rgba(22, 13, 7, 0.72)",
            border: `2px solid ${EARTH_PALETTE.brassDark}`,
            boxShadow: "0 26px 60px rgba(0, 0, 0, 0.78)",
          }}
        >
          {/* Mounted Widescreen Aged-Parchment Poster Sheet */}
          <Box
            sx={{
              ...AGED_PARCHMENT_SX,
              position: "relative",
              borderRadius: "3px",
              p: { xs: "10px", sm: "14px" },
              boxShadow:
                "inset 0 0 44px rgba(120, 82, 38, 0.34), 0 4px 16px rgba(0, 0, 0, 0.45)",
            }}
          >
            {/* Double-Ruled Sepia Ink Poster Frame */}
            <Box
              sx={{
                position: "relative",
                border: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                outline: `1px solid ${EARTH_PALETTE.sepiaRuleSoft}`,
                outlineOffset: "-6px",
                minHeight: { xs: "auto", md: 585 },
                overflow: "hidden",
                pb: { xs: 3, md: 6.5 },
              }}
            >
              <SepiaCornerScroll corner="top-left" />
              <SepiaCornerScroll corner="top-right" />
              <SepiaCornerScroll corner="bottom-left" />
              <SepiaCornerScroll corner="bottom-right" />

              {/* Top-Right In-Poster Parchment Tab Strip (matching MA9KDJHHJ60RN) */}
              <Box
                component="nav"
                aria-label="Landing page sections"
                sx={{
                  position: { xs: "relative", md: "absolute" },
                  top: { md: 10 },
                  right: { md: 52 },
                  zIndex: 7,
                  mx: { xs: "auto", md: 0 },
                  mt: { xs: 1.5, md: 0 },
                  width: "fit-content",
                  maxWidth: "94%",
                  px: { xs: 1.75, sm: 2.5 },
                  py: 0.75,
                  backgroundColor: "#efe1c4",
                  border: `1.5px solid ${EARTH_PALETTE.sepiaRule}`,
                  borderRadius: "3px",
                  boxShadow: "0 6px 16px rgba(24, 14, 6, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1, sm: 1.5 },
                }}
              >
                <Box component="span" aria-hidden="true" sx={brassRivetSx} />
                <Stack
                  direction="row"
                  flexWrap="wrap"
                  justifyContent="center"
                  alignItems="center"
                  useFlexGap
                  spacing={{ xs: 0.75, sm: 1.25 }}
                >
                  {POSTER_TABS.map((tab, idx) => (
                    <Stack
                      key={tab.label}
                      direction="row"
                      spacing={{ xs: 0.75, sm: 1.25 }}
                      alignItems="center"
                    >
                      <Link href={tab.href} style={{ textDecoration: "none" }}>
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontSize: { xs: "0.74rem", sm: "0.84rem" },
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.parchmentInk,
                            transition: "color 0.15s ease",
                            "&:hover": {
                              color: EARTH_PALETTE.cinnabar,
                            },
                          }}
                        >
                          {tab.label}
                        </Typography>
                      </Link>
                      {idx < POSTER_TABS.length - 1 && (
                        <Box
                          component="span"
                          aria-hidden="true"
                          sx={{
                            color: EARTH_PALETTE.sepiaRule,
                            fontSize: "0.75rem",
                          }}
                        >
                          &bull;
                        </Box>
                      )}
                    </Stack>
                  ))}
                </Stack>
                <Box component="span" aria-hidden="true" sx={brassRivetSx} />
              </Box>

              {/* Right 62% Diagonal Torn-Paper 3-Era Collage (Desktop Absolute / Mobile Stacked) */}
              <Box
                sx={{
                  position: { xs: "relative", md: "absolute" },
                  top: { md: 0 },
                  right: { md: 0 },
                  bottom: { md: 0 },
                  width: { xs: "100%", md: "63%" },
                  height: { xs: 330, sm: 410, md: "100%" },
                  mt: { xs: 2, md: 0 },
                  zIndex: 2,
                  overflow: "hidden",
                  WebkitMaskImage: {
                    xs: "linear-gradient(180deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                    md: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 7%, black 17%, black 100%)",
                  },
                  maskImage: {
                    xs: "linear-gradient(180deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                    md: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 7%, black 17%, black 100%)",
                  },
                }}
              >
                {/* Collage Layer 1 (Left-Center Main Ensemble): Campaign.png */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: "2%",
                    width: { xs: "64%", md: "63%" },
                  }}
                >
                  <Image
                    src={MARKETING_IMAGES.assets.campaign}
                    alt="Dragon, martial artist, sorceress, monk, and detective battling across eras"
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "28% 22%",
                    }}
                    priority
                    loader={imageKitLoader}
                    sizes="(max-width: 900px) 500px, 880px"
                  />
                </Box>

                {/* Torn-Paper Cream Seam Backing for Upper-Right Shard */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "49%",
                    height: "59%",
                    backgroundColor: "#efe0c2",
                    clipPath:
                      "polygon(8% 0%, 100% 0%, 100% 72%, 25% 100%, 19% 73%, 13% 38%)",
                    filter: "drop-shadow(-4px 3px 6px rgba(18, 10, 4, 0.65))",
                  }}
                />
                {/* Collage Layer 2 (Upper-Right Diagonal Torn Shard): 1850s Shaolin Master */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "48.2%",
                    height: "58.2%",
                    clipPath:
                      "polygon(9.5% 0%, 100% 0%, 100% 71%, 26% 98.5%, 20% 72%, 14.5% 38%)",
                  }}
                >
                  <Image
                    src={MARKETING_IMAGES.junctures.past}
                    alt="1850s Shaolin master before misty pagodas and river steamships"
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "52% 28%",
                    }}
                    priority
                    loader={imageKitLoader}
                    sizes="(max-width: 900px) 300px, 510px"
                  />
                </Box>

                {/* Torn-Paper Cream Seam Backing for Lower-Right Shard */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: "49%",
                    height: "61%",
                    backgroundColor: "#efe0c2",
                    clipPath:
                      "polygon(24.5% 29.5%, 100% 0%, 100% 100%, 8% 100%, 14% 68%, 19% 48%)",
                    filter: "drop-shadow(-5px -2px 8px rgba(18, 10, 4, 0.72))",
                  }}
                />
                {/* Collage Layer 3 (Lower-Right Diagonal Torn Shard): 2056 Wasteland War-Rig */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: "48.2%",
                    height: "60.2%",
                    clipPath:
                      "polygon(25.8% 31%, 100% 1.8%, 100% 100%, 9.6% 100%, 15.5% 68%, 20.5% 48%)",
                  }}
                >
                  <Image
                    src={MARKETING_IMAGES.junctures.futureWasteland}
                    alt="2056 wasteland war-rig convoy and leaping gunslinger"
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "50% 34%",
                    }}
                    priority
                    loader={imageKitLoader}
                    sizes="(max-width: 900px) 40vw, 450px"
                  />
                </Box>

                {/* Subtle warm sepia paper-edge vignette around outer poster rim */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    boxShadow:
                      "inset -18px 0 28px rgba(235, 220, 192, 0.48), inset 0 -22px 30px rgba(28, 18, 10, 0.35)",
                    pointerEvents: "none",
                  }}
                />
              </Box>

              {/* Left Editorial Woodblock Title & CTA Lockup */}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 5,
                  width: { xs: "100%", md: "44%" },
                  px: { xs: 2, sm: 4, md: 4.5 },
                  pt: { xs: 2.5, md: 6.5 },
                  pb: { xs: 1, md: 3 },
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <CrestFlourish />

                {/* Hand-Inked Vermilion Woodblock Display Logo */}
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontFamily: EARTH_FONTS.woodblock,
                    fontWeight: 400,
                    fontSize: { xs: "3.1rem", sm: "4.2rem", lg: "4.75rem" },
                    lineHeight: 0.98,
                    letterSpacing: "0.03em",
                    color: EARTH_PALETTE.cinnabar,
                    WebkitTextStroke: "1.5px #5a180c",
                    textShadow: `
                      0 2px 0 #f4ead4,
                      3px 4px 0 ${EARTH_PALETTE.parchmentInk},
                      0 10px 20px rgba(38, 24, 12, 0.22)
                    `,
                    userSelect: "none",
                  }}
                >
                  CHI WAR
                </Typography>

                {/* Curved Sepia-Ink Ribbon Banner */}
                <ArchedActionRibbon />

                {/* Factual Grounded Subhead */}
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: { xs: "1rem", sm: "1.14rem" },
                    lineHeight: 1.32,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchmentInk,
                    maxWidth: 360,
                    mb: 2.75,
                  }}
                >
                  The Feng Shui 2 Campaign &amp; Live Fight Tracker
                </Typography>

                {/* Signature Woodblock Red Stamp CTA + Brass Mechanical SHOT 12 Medallion */}
                <Box
                  sx={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    maxWidth: 410,
                    mb: 2.5,
                  }}
                >
                  <Link
                    href="/register"
                    passHref
                    style={{
                      textDecoration: "none",
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <ButtonBase
                      sx={{
                        ...woodblockRedStampSx,
                        width: "100%",
                        py: { xs: 1.75, sm: 2 },
                        pl: { xs: 2.5, sm: 3.25 },
                        pr: { xs: 11, sm: 13.5 },
                        justifyContent: "flex-start",
                        textAlign: "left",
                      }}
                    >
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontWeight: 700,
                            fontSize: { xs: "1.3rem", sm: "1.55rem" },
                            lineHeight: 1.05,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.parchmentLight,
                            textShadow: "0 2px 0 rgba(72, 16, 8, 0.8)",
                          }}
                        >
                          Start Your
                          <br />
                          Campaign
                        </Typography>
                        <Box
                          component="span"
                          aria-hidden="true"
                          sx={{
                            fontSize: { xs: "1.45rem", sm: "1.75rem" },
                            color: EARTH_PALETTE.parchmentLight,
                            lineHeight: 1,
                          }}
                        >
                          &#10140;
                        </Box>
                      </Stack>
                    </ButtonBase>
                  </Link>

                  {/* Overlapping Engraved Brass Mechanical SHOT 12 Medallion */}
                  <Link
                    href="/register"
                    aria-hidden="true"
                    tabIndex={-1}
                    style={{ textDecoration: "none" }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        right: { xs: -4, sm: -8 },
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: { xs: 96, sm: 116 },
                        height: { xs: 96, sm: 116 },
                        zIndex: 4,
                        filter: "drop-shadow(0 8px 16px rgba(24, 14, 6, 0.55))",
                        transition: "transform 0.25s ease",
                        "&:hover": {
                          transform:
                            "translateY(-50%) rotate(8deg) scale(1.04)",
                        },
                      }}
                    >
                      <Image
                        src={MARKETING_IMAGES.ornaments.shotDial}
                        alt=""
                        fill
                        sizes="120px"
                        style={{ objectFit: "contain" }}
                        priority
                      />
                    </Box>
                  </Link>
                </Box>

                {/* Bottom Ink Tagline */}
                <Typography
                  component="p"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: { xs: "0.75rem", sm: "0.82rem" },
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.parchmentInk,
                    mb: 1,
                  }}
                >
                  Choose Your Era &bull; Manage Your Shots &bull; Unleash Kung
                  Fu
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: EARTH_FONTS.serif,
                    fontSize: "0.95rem",
                    color: EARTH_PALETTE.parchmentMutedInk,
                  }}
                >
                  Already running a table?{" "}
                  <Link
                    href="/login"
                    style={{
                      color: EARTH_PALETTE.cinnabarDeep,
                      fontWeight: 700,
                      textDecoration: "underline",
                    }}
                  >
                    Sign in here
                  </Link>
                  .
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
