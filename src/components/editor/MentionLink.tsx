"use client"

import type React from "react"
import { EntityLink } from "@/components/ui"
import {
  AdventurePopup,
  CharacterPopup,
  VehiclePopup,
  SitePopup,
  PartyPopup,
  FactionPopup,
  SchtickPopup,
  WeaponPopup,
  JuncturePopup,
} from "@/components/popups"
import { useEntityName } from "@/hooks"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const popupMap: Record<string, React.ComponentType<any>> = {
  Adventure: AdventurePopup,
  Character: CharacterPopup,
  Vehicle: VehiclePopup,
  Site: SitePopup,
  Party: PartyPopup,
  Faction: FactionPopup,
  Schtick: SchtickPopup,
  Weapon: WeaponPopup,
  Juncture: JuncturePopup,
}

export interface MentionLinkProps {
  id: string
  label: string
  className: string
}

export default function MentionLink({
  id,
  label,
  className,
}: MentionLinkProps) {
  const PopupComponent = popupMap[className]
  const { name } = useEntityName(id, className)

  // Use fetched name, fall back to static label (shown immediately, no loading state)
  const displayName = name || label

  return (
    <EntityLink
      entity={{ id, entity_class: className }}
      popupOverride={PopupComponent}
    >
      {displayName}
    </EntityLink>
  )
}
