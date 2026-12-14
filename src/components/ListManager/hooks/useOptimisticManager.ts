/**
 * useOptimisticManager Hook
 *
 * Provides optimistic add/delete handlers for child entity management.
 * Updates local state immediately, then syncs with server. Automatically
 * reverts on error.
 *
 * @module components/ListManager/hooks/useOptimisticManager
 */

import { useCallback, type Dispatch, type SetStateAction } from "react"
import type { Entity, Fight } from "@/types"
import { filterConfigs } from "@/lib/filterConfigs"

interface AutocompleteOption {
  id: string
  name: string
}

/**
 * Props for the useOptimisticManager hook.
 *
 * @property childEntities - Current array of child entities
 * @property setChildEntities - State setter for child entities
 * @property optimisticUpdateRef - Ref to flag optimistic updates in progress
 * @property childIds - Current array of child entity IDs
 * @property onListUpdate - Callback to persist changes to parent entity
 * @property parentEntity - The parent Fight entity
 * @property childIdsKey - Property name for child IDs on parent (e.g., "character_ids")
 * @property childEntityName - Type of child entity
 * @property setCurrentPage - Pagination state setter
 * @property allowDuplicates - Allow adding the same entity multiple times (e.g., multiple instances of same enemy)
 */
interface UseOptimisticManagerProps {
  childEntities: Entity[]
  setChildEntities: Dispatch<SetStateAction<Entity[]>>
  optimisticUpdateRef: React.MutableRefObject<boolean>
  childIds: string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onListUpdate?: (updatedEntity: any) => Promise<void> | void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parentEntity: Fight | Entity | any
  childIdsKey: string
  childEntityName: keyof typeof filterConfigs
  setCurrentPage: (page: number) => void
  allowDuplicates?: boolean
}

/**
 * Hook providing optimistic add/delete handlers for child entities.
 *
 * Implements the optimistic update pattern:
 * 1. Update local state immediately for responsive UI
 * 2. Call server to persist changes
 * 3. Revert local state if server call fails
 *
 * @param props - Configuration props including entities, callbacks, and refs
 * @returns Object with handleAdd and handleDelete callbacks
 *
 * @example
 * ```tsx
 * const { handleAdd, handleDelete } = useOptimisticManager({
 *   childEntities,
 *   setChildEntities,
 *   optimisticUpdateRef,
 *   childIds,
 *   onListUpdate: updateFight,
 *   parentEntity: fight,
 *   childIdsKey: "character_ids",
 *   childEntityName: "Character",
 *   setCurrentPage,
 * })
 *
 * // Add a character
 * await handleAdd(selectedCharacter)
 *
 * // Remove a character
 * await handleDelete(characterToRemove)
 * ```
 */
export function useOptimisticManager({
  childEntities,
  setChildEntities,
  optimisticUpdateRef,
  childIds,
  onListUpdate,
  parentEntity,
  childIdsKey,
  childEntityName,
  setCurrentPage,
  allowDuplicates = false,
}: UseOptimisticManagerProps) {
  const handleAdd = useCallback(
    async (child: AutocompleteOption | Entity | string | null) => {
      // Skip duplicate check if duplicates are allowed
      const childId = child && typeof child !== "string" ? child.id : undefined
      const isDuplicate =
        !allowDuplicates && Boolean(childId && childIds.includes(childId))
      if (child && typeof child !== "string" && !isDuplicate) {
        // Mark that we're doing an optimistic update
        optimisticUpdateRef.current = true
        // Locally update childEntities
        const updatedEntities = [...childEntities, child as Entity]
        setChildEntities(updatedEntities)
        // Use the updated entities list to build the new IDs array
        const newChildIds = updatedEntities.map(entity => entity.id)
        try {
          await onListUpdate?.({ ...parentEntity, [childIdsKey]: newChildIds })
          setCurrentPage(1)
        } catch (error) {
          console.error(
            `Failed to add ${childEntityName.toLowerCase()}:`,
            error
          )
          // Revert local update on error
          optimisticUpdateRef.current = false
          setChildEntities(prev =>
            prev.filter(entity => entity.id !== child.id)
          )
        }
      }
    },
    [
      childIds,
      childEntities,
      onListUpdate,
      parentEntity,
      childIdsKey,
      childEntityName,
      setChildEntities,
      optimisticUpdateRef,
      setCurrentPage,
      allowDuplicates,
    ]
  )

  const handleDelete = useCallback(
    async (item: Entity) => {
      // Mark that we're doing an optimistic update
      optimisticUpdateRef.current = true

      // Locally update childEntities
      let updatedEntities: Entity[]

      if (allowDuplicates) {
        // When duplicates are allowed, only remove the first matching instance
        const indexToRemove = childEntities.findIndex(
          entity => entity.id === item.id
        )
        if (indexToRemove !== -1) {
          updatedEntities = [
            ...childEntities.slice(0, indexToRemove),
            ...childEntities.slice(indexToRemove + 1),
          ]
        } else {
          updatedEntities = childEntities
        }
      } else {
        // Standard behavior: remove all with matching ID (should only be one)
        updatedEntities = childEntities.filter(entity => entity.id !== item.id)
      }

      setChildEntities(updatedEntities)
      // Use the updated entities list to build the new IDs array
      const newChildIds = updatedEntities.map(entity => entity.id)
      try {
        await onListUpdate?.({ ...parentEntity, [childIdsKey]: newChildIds })
      } catch (error) {
        console.error(
          `Failed to delete ${childEntityName.toLowerCase()}:`,
          error
        )
        // Revert local update on error
        optimisticUpdateRef.current = false
        setChildEntities(prev => [...prev, item])
      }
    },
    [
      childEntities,
      onListUpdate,
      parentEntity,
      childIdsKey,
      childEntityName,
      setChildEntities,
      optimisticUpdateRef,
      allowDuplicates,
    ]
  )

  return { handleAdd, handleDelete }
}
