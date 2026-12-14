import { Stack, Typography } from "@mui/material"
import pluralize from "pluralize"

type GridViewProps<T extends { id: string }> = {
  resourceName: string
  entities: T[]
  handleDelete: (entity: T) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  DetailComponent: React.ComponentType<any>
}

export function GridView<T extends { id: string }>({
  resourceName,
  entities,
  handleDelete,
  DetailComponent,
}: GridViewProps<T>) {
  return (
    <Stack spacing={2}>
      {entities.length === 0 && (
        <Typography sx={{ color: "#ffffff" }}>
          No {pluralize(resourceName)} available
        </Typography>
      )}
      {entities.map(entity => (
        <DetailComponent
          {...{ [resourceName]: entity }}
          key={entity.id}
          onDelete={handleDelete}
        />
      ))}
    </Stack>
  )
}
