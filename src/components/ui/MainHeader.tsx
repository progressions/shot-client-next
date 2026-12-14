import { Box, Stack, Typography } from "@mui/material"

export type MainHeaderProps = {
  title: string
  icon?: React.ReactNode
  subtitle?: string
}

export function MainHeader({ title, icon, subtitle }: MainHeaderProps) {
  return (
    <Box sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Box sx={{ paddingTop: 1 }}>{icon}</Box>
        <Typography variant="h4" gutterBottom={!subtitle}>
          {title}
        </Typography>
      </Stack>
      {subtitle && (
        <Typography variant="subtitle1" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  )
}
