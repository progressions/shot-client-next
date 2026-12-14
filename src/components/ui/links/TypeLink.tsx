"use client"
import { Entity } from "@/types"
import EntityLink from "./EntityLink"
import { TypePopup } from "@/components/popups"

type TypeLinkProperties = {
  characterType?: string
  vehicleType?: string
  data?: string | object
  disablePopup?: boolean
}

export default function TypeLink({
  characterType,
  vehicleType,
  data,
  disablePopup = false,
}: TypeLinkProperties) {
  const resolvedType = characterType || vehicleType || ""
  const entity: Entity = {
    id: resolvedType,
    name: resolvedType,
    image_url: "",
    entity_class: "Type",
  }

  return (
    <EntityLink
      entity={entity}
      data={data}
      disablePopup={disablePopup}
      popupOverride={TypePopup}
      sx={{
        fontWeight: "bold",
        textDecoration: "underline",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      {resolvedType}
    </EntityLink>
  )
}
