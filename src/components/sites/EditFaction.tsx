"use client"

import type { Entity, Faction } from "@/types"
import { useState, useEffect } from "react"
import { FactionAutocomplete } from "@/components/autocomplete"

type EditFactionProps<T extends Entity = Entity> = {
  entity: T
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateEntity: (entity: any) => void
}

export default function EditFaction<T extends Entity = Entity>({
  entity,
  updateEntity,
}: EditFactionProps<T>) {
  const [faction, setFaction] = useState(entity.faction)

  // Sync local state with entity prop changes from WebSocket
  useEffect(() => {
    setFaction(entity.faction)
  }, [entity.faction])

  const handleFactionChange = async (value: Faction | null) => {
    if (!value) return

    const updatedEntity = {
      ...entity,
      faction: value,
      faction_id: value.id,
    }
    setFaction(value)
    updateEntity(updatedEntity)
  }

  return (
    <FactionAutocomplete
      value={faction?.id || ""}
      onChange={handleFactionChange}
      exclude={entity.faction_id ? [entity.faction_id] : []}
    />
  )
}
