"use client"
import { Entity } from "@/types"
import EntityLink from "./EntityLink"
import { Icon } from "../Icon"
import dynamic from "next/dynamic"

// Dynamically import InfoPopup to break circular dependency
const InfoPopup = dynamic(() => import("@/components/popups/InfoPopup"), {
  ssr: false,
})

type InfoLinkProperties = {
  info: string
  keyword?: string
  data?: string | object
  href?: string
  disablePopup?: boolean
  disableIcon?: boolean
}

export default function InfoLink({
  info,
  keyword = info,
  data,
  href,
  disablePopup = false,
  disableIcon = false,
}: InfoLinkProperties) {
  const entity: Entity = {
    id: info,
    name: info,
    image_url: "",
    entity_class: "Info",
  }
  return (
    <EntityLink
      entity={entity}
      data={data}
      href={href}
      disablePopup={disablePopup}
      popupOverride={InfoPopup}
      sx={{
        fontWeight: "bold",
        textDecoration: "underline",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      {!disableIcon && <Icon keyword={keyword} size={16} sx={{ mr: 0.5 }} />}
      {info}
    </EntityLink>
  )
}
