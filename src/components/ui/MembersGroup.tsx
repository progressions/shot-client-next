import { AvatarGroup, Box } from "@mui/material"
import { SystemStyleObject, Theme } from "@mui/system"
import pluralize from "pluralize"
import { EntityAvatar } from "@/components/avatars"

import type { Entity } from "@/types"

// Define a generic type for the items and props
interface MembersGroupProps<T extends Entity = Entity> {
  items: T[]
  max?: number
  sx?: SystemStyleObject<Theme>
  disableImageViewer?: boolean
}

export function MembersGroup<T extends Entity = Entity>({
  items,
  max = 5,
  sx,
  disableImageViewer = true,
}: MembersGroupProps<T>) {
  return (
    <AvatarGroup
      sx={sx}
      max={max}
      slotProps={{
        surplus: {
          sx: {
            lineHeight: "30px",
            textAlign: "center",
            width: "30px",
            height: "30px",
            fontSize: "0.75rem",
          },
        },
      }}
      renderSurplus={surplus => (
        <Box
          component="span"
          sx={{ width: 30, height: 30, fontSize: "0.75rem" }}
        >
          +{surplus.toString()}
        </Box>
      )}
    >
      {items.map(item => (
        <EntityAvatar
          entity={item}
          href={
            item.id && item.entity_class
              ? `/${pluralize(item.entity_class.toLowerCase())}/${item.id}`
              : undefined
          }
          key={item.id} // Assumes each item has an 'id' property; adjust if needed
          sx={{ width: 30, height: 30, fontSize: "0.75rem" }}
          disableImageViewer={disableImageViewer}
        />
      ))}
    </AvatarGroup>
  )
}
