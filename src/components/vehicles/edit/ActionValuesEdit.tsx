"use client"
import type { Vehicle } from "@/types"
import { Box, Grid } from "@mui/material"
import { VS } from "@/services"
import { ActionValueEdit as ActionValue } from "@/components/characters"
type ActionValuesEditProps = {
  entity: Vehicle
  size?: "small" | "large"
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setEntity: (entity: any) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateEntity: (updatedEntity: any) => Promise<void>
}
export default function ActionValuesEdit({
  entity,
  size = "large",
  setEntity,
  updateEntity,
}: ActionValuesEditProps) {
  return (
    <Box sx={{ width: "100%" }}>
      <Grid container spacing={2} justifyContent="center">
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <ActionValue
            name="Acceleration"
            value={VS.acceleration(entity)}
            size={size}
            character={entity}
            setCharacter={setEntity}
            updateCharacter={updateEntity}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <ActionValue
            name="Handling"
            value={VS.handling(entity)}
            size={size}
            character={entity}
            setCharacter={setEntity}
            updateCharacter={updateEntity}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <ActionValue
            name="Squeal"
            value={VS.squeal(entity)}
            size={size}
            character={entity}
            setCharacter={setEntity}
            updateCharacter={updateEntity}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <ActionValue
            name="Frame"
            value={VS.frame(entity)}
            size={size}
            character={entity}
            setCharacter={setEntity}
            updateCharacter={updateEntity}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
          <ActionValue
            name="Crunch"
            value={VS.crunch(entity)}
            size={size}
            character={entity}
            setCharacter={setEntity}
            updateCharacter={updateEntity}
          />
        </Grid>
      </Grid>
    </Box>
  )
}
