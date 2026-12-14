"use client"
import React, { useMemo } from "react"
import type { Character, Vehicle, Shot } from "@/types"
import CharacterSelector from "./CharacterSelector"

// Re-exporting this type for convenience in parent components
export type CharacterTypeFilter =
  | "PC"
  | "Ally"
  | "Mook"
  | "Featured Foe"
  | "Boss"
  | "Uber-Boss"

interface TargetSelectorProps {
  // Data
  allShots: Shot[]
  actor?: Character | Vehicle // The character performing the action

  // Configuration from CharacterSelector that we want to expose
  selectionMode?: "single" | "multiple"
  filterFunction?:
    | ((character: Character) => boolean)
    | ((shot: Shot, actor?: Character | Vehicle) => boolean)
  characterTypes?: CharacterTypeFilter[]
  excludeShotId?: string
  disabled?: boolean
  showShotNumbers?: boolean
  borderColor?: string

  // State Management
  selectedIds: string | string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelectionChange: (selectedIds: any) => void

  // UI Customization
  children?: (selectedTargets: (Character | Vehicle)[]) => React.ReactNode
}

export default function TargetSelector({
  allShots,
  actor,
  selectionMode = "single",
  filterFunction,
  characterTypes,
  excludeShotId,
  disabled,
  showShotNumbers,
  borderColor,
  selectedIds,
  onSelectionChange,
  children,
}: TargetSelectorProps) {
  const handleSelect = (shotId: string) => {
    if (selectionMode === "single") {
      // For single select, deselect if clicking the same one
      const newSelection = selectedIds === shotId ? "" : shotId
      onSelectionChange(newSelection)
    } else {
      // For multi-select, toggle the ID in the array
      const currentSelection = (selectedIds as string[]) || []
      const newSelection = currentSelection.includes(shotId)
        ? currentSelection.filter(id => id !== shotId)
        : [...currentSelection, shotId]
      onSelectionChange(newSelection)
    }
  }

  const selectedTargets = useMemo(() => {
    const ids = Array.isArray(selectedIds) ? selectedIds : [selectedIds]
    if (ids.length === 0 || !ids[0]) return []

    const targets: (Character | Vehicle)[] = []
    const targetMap = new Map(ids.map(id => [id, true]))

    for (const shot of allShots) {
      const entity = shot.character || shot.vehicle
      if (entity && targetMap.has(entity.shot_id!)) {
        targets.push(entity)
      }
    }
    return targets
  }, [selectedIds, allShots])

  const normalizedFilter = useMemo(() => {
    if (!filterFunction) return undefined
    if (filterFunction.length >= 2) {
      return (char: Character) => {
        const shot =
          allShots.find(
            s =>
              s.character?.shot_id === char.shot_id ||
              s.vehicle?.shot_id === char.shot_id
          ) || ({ character: char } as Shot)
        return (
          filterFunction as (shot: Shot, actor?: Character | Vehicle) => boolean
        )(shot, actor)
      }
    }
    return filterFunction as (character: Character) => boolean
  }, [filterFunction, allShots, actor])

  return (
    <>
      <CharacterSelector
        shots={allShots}
        selectedShotId={
          selectionMode === "single" ? (selectedIds as string) : undefined
        }
        selectedShotIds={
          selectionMode === "multiple" ? (selectedIds as string[]) : undefined
        }
        onSelect={handleSelect}
        multiSelect={selectionMode === "multiple"}
        filterFunction={normalizedFilter}
        characterTypes={characterTypes}
        excludeShotId={excludeShotId}
        disabled={disabled}
        showShotNumbers={showShotNumbers}
        borderColor={borderColor}
      />
      {children && children(selectedTargets)}
    </>
  )
}
