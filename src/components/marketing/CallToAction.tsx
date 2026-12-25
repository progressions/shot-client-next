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
  woodblockRedStampSx,
} from "./themeTokens"
import { SepiaCornerScroll } from "./HeroSection"

const FOOTER_LINKS = [
  { label: "Documentation", href: "/documentation" },
  { label: "About Chi War", href: "/about" },
  { label: "Support", href: "/support" },
] as const

export function CallToAction() {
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
        <Box
          sx={{
            p: { xs: "6px", sm: "10px" },
            borderRadius: "4px",
            backgroundColor: "rgba(22, 13, 7, 0.72)",
            border: `2px solid ${EARTH_PALETTE.brassDark}`,
            boxShadow: "0 24px 52px rgba(0, 0, 0, 0.78)",
          }}
        >
          <Box
            sx={{
              ...AGED_PARCHMENT_SX,
              position: "relative",
              borderRadius: "3px",
              p: { xs: "10px", sm: "14px" },
            }}
          >
            <Box
              sx={{
                position: "relative",
                border: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                outline: `1px solid ${EARTH_PALETTE.sepiaRuleSoft}`,
                outlineOffset: "-6px",
                overflow: "hidden",
                minHeight: { xs: "auto", md: 320 },
                display: "flex",
                alignItems: "center",
              }}
            >
              <SepiaCornerScroll corner="top-left" />
              <SepiaCornerScroll corner="top-right" />
              <SepiaCornerScroll corner="bottom-left" />
              <SepiaCornerScroll corner="bottom-right" />

              {/* Right Lantern-Lit Temple Painting Feathered Seamlessly into the Parchment */}
              <Box
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: "54%",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 18%, black 36%, black 100%)",
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 18%, black 36%, black 100%)",
                }}
              >
                <Image
                  src={MARKETING_IMAGES.assets.eatersOfTheLotus}
                  alt="Lantern-lit palace of the Eaters of the Lotus"
                  fill
                  style={{ objectFit: "cover", objectPosition: "center 32%" }}
                  sizes="55vw"
                  loading="eager"
                  loader={imageKitLoader}
                />
              </Box>

              {/* Left / Center Honest Call-to-Action Copy & Woodblock Buttons */}
              <Box
                sx={{
                  position: "relative",
                  zIndex: 3,
                  width: { xs: "100%", md: "56%" },
                  px: { xs: 2.5, sm: 5, md: 6 },
                  py: { xs: 4, sm: 5 },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontFamily: EARTH_FONTS.action,
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: EARTH_PALETTE.cinnabarDeep,
                    mb: 0.75,
                  }}
                >
                  Ready for the Opening Fight Scene
                </Typography>

                <Typography
                  variant="h3"
                  component="h2"
                  sx={{
                    fontFamily: EARTH_FONTS.woodblock,
                    fontWeight: 400,
                    fontSize: { xs: "1.75rem", sm: "2.2rem", md: "2.45rem" },
                    lineHeight: 1.15,
                    color: EARTH_PALETTE.parchmentInk,
                    mb: 1.5,
                  }}
                >
                  Gather Your Crew. Roll Initiative.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: EARTH_FONTS.serif,
                    fontSize: { xs: "1.04rem", md: "1.14rem" },
                    lineHeight: 1.55,
                    color: EARTH_PALETTE.parchmentMutedInk,
                    maxWidth: 540,
                    mx: { xs: "auto", md: 0 },
                    mb: 3,
                  }}
                >
                  Create an account in your browser, set up your campaign, and
                  run your next Feng Shui 2 session with live Shot tracking,
                  character sheets, and cross-juncture world notes.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  alignItems="center"
                  justifyContent={{ xs: "center", md: "flex-start" }}
                  sx={{ mb: 3 }}
                >
                  <Link
                    href="/register"
                    passHref
                    style={{ textDecoration: "none" }}
                  >
                    <ButtonBase
                      sx={{
                        ...woodblockRedStampSx,
                        px: 3.5,
                        py: 1.5,
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: "1.12rem",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: EARTH_PALETTE.parchmentLight,
                        }}
                      >
                        Create Account &nbsp;&#10140;
                      </Typography>
                    </ButtonBase>
                  </Link>

                  <Link
                    href="/login"
                    passHref
                    style={{ textDecoration: "none" }}
                  >
                    <ButtonBase
                      sx={{
                        px: 3.25,
                        py: 1.5,
                        borderRadius: "10px",
                        backgroundColor: "rgba(244, 234, 212, 0.85)",
                        border: `2px solid ${EARTH_PALETTE.sepiaRule}`,
                        boxShadow: "0 5px 12px rgba(38, 24, 12, 0.16)",
                        transition: "all 0.18s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          borderColor: EARTH_PALETTE.cinnabar,
                          backgroundColor: "#f7eedb",
                        },
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: EARTH_FONTS.action,
                          fontWeight: 700,
                          fontSize: "1.08rem",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: EARTH_PALETTE.parchmentInk,
                        }}
                      >
                        Sign In
                      </Typography>
                    </ButtonBase>
                  </Link>
                </Stack>

                {/* Grounded Real Navigation Links */}
                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  useFlexGap
                  justifyContent={{ xs: "center", md: "flex-start" }}
                  alignItems="center"
                >
                  {FOOTER_LINKS.map((item, idx) => (
                    <Stack
                      key={item.href}
                      direction="row"
                      spacing={2}
                      alignItems="center"
                    >
                      <Link href={item.href} style={{ textDecoration: "none" }}>
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: EARTH_FONTS.action,
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: EARTH_PALETTE.sepiaRule,
                            "&:hover": {
                              color: EARTH_PALETTE.cinnabar,
                              textDecoration: "underline",
                            },
                          }}
                        >
                          {item.label}
                        </Typography>
                      </Link>
                      {idx < FOOTER_LINKS.length - 1 && (
                        <Box
                          component="span"
                          aria-hidden="true"
                          sx={{
                            color: EARTH_PALETTE.sepiaRuleSoft,
                            fontSize: "0.75rem",
                          }}
                        >
                          &bull;
                        </Box>
                      )}
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
