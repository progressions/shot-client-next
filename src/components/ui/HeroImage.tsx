"use client"

import { Box } from "@mui/material"
import type { Entity } from "@/types"
import { PositionableImage } from "./PositionableImage"

type HeroImageProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  entity: Entity | any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setEntity?: (entity: any) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateEntity?: (entity: any) => Promise<void> | void
  pageContext?: "index" | "entity" | "play" | "edit"
  positionable?: boolean
  height?: number | string
  creationMode?: boolean
  onPositionChange?: (position: {
    x_position: number
    y_position: number
    context: string
  }) => void
}

export function HeroImage({
  entity,
  setEntity,
  pageContext = "entity",
  positionable = true,
  height = 300,
  creationMode = false,
  onPositionChange,
}: HeroImageProps) {
  const numericHeight =
    typeof height === "string" ? Number(height) || 300 : height
  if (positionable) {
    return (
      <PositionableImage
        entity={entity}
        setEntity={setEntity}
        pageContext={pageContext}
        height={numericHeight}
        creationMode={creationMode}
        onPositionChange={onPositionChange}
      />
    )
  }

  if (!positionable && !entity.image_url) {
    return null
  }
  if (!entity.image_url) {
    return (
      <Box
        sx={{
          border: "1px dashed",
          width: "100%",
          height: `${height}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      ></Box>
    )
  }
  return (
    <Box
      component="img"
      src={entity.image_url}
      alt={entity.name}
      sx={{
        width: "100%",
        height: `${height}px`,
        objectFit: "cover",
        objectPosition: "50% 20%",
        mb: 2,
        display: "block",
        mx: "auto",
      }}
    />
  )
}
