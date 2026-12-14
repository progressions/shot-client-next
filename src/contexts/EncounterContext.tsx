"use client"

/**
 * EncounterContext - Real-Time Combat/Fight State Management
 *
 * Provides state management for active combat encounters (fights) including:
 * - Current encounter data with shots, characters, and vehicles
 * - Weapons and schticks lookup maps for quick access
 * - Real-time WebSocket updates for multiplayer combat
 * - Shot spending and initiative tracking
 * - Selected actor state for combat UI
 *
 * Must be wrapped around encounter/fight pages via EncounterProvider.
 * Uses Phoenix Channels for real-time synchronization between players.
 *
 * @module contexts/EncounterContext
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import type {
  Entity,
  Encounter,
  Weapon,
  Schtick,
  EditorChangeEvent,
} from "@/types"
import {
  FormStateType,
  FormActions,
  type FormStateAction,
  useForm,
} from "@/reducers"
import { useCampaignStateContext, useClient } from "@/contexts/AppContext"
import { useEntity } from "@/hooks"

function generateActionId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/**
 * Animation transition settings for encounter UI changes.
 */
export const encounterTransition = {
  duration: 1,
  ease: "easeInOut",
} as const

const EncounterContext = createContext<EncounterContextType | undefined>(
  undefined
)

type FormStateData = {
  encounter: Encounter
  weapons: { [id: string]: Weapon }
  schticks: { [id: string]: Schtick }
}

interface EncounterClient {
  spendShots: (entity: Entity, shotCost: number) => Promise<void>
}

interface EncounterContextType {
  encounter: Encounter
  weapons: { [id: string]: Weapon }
  schticks: { [id: string]: Schtick }
  loading: boolean
  error: string | null | undefined
  encounterState: FormStateType<FormStateData>
  dispatchEncounter: (action: FormStateAction<FormStateData>) => void
  updateEncounter: (entity: Encounter) => void
  deleteEncounter: () => void
  changeAndSaveEncounter: (
    event:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | EditorChangeEvent
  ) => void
  currentShot: number | undefined
  ec: EncounterClient
  selectedActorId: string | null
  selectedActorShot: number | null
  setSelectedActor: (actorId: string | null, shot: number | null) => void
}

export function EncounterProvider({
  encounter,
  children,
}: {
  encounter: Encounter
  children: React.ReactNode
}) {
  const { client } = useClient()
  const { subscribeToEntity } = useCampaignStateContext()
  const { formState: encounterState, dispatchForm: dispatchEncounter } =
    useForm<FormStateData>({
      encounter,
      weapons: {},
      schticks: {},
    })
  const { loading, error, data } = encounterState
  const { encounter: contextEncounter, weapons, schticks } = data
  const { deleteEntity, updateEntity, handleChangeAndSave } = useEntity(
    encounter,
    dispatchEncounter
  )
  const currentShot = contextEncounter?.shots?.[0]?.shot
  const pendingActionIdsRef = useRef<Set<string>>(new Set())
  const pendingActionTimersRef = useRef<
    Map<string, ReturnType<typeof setTimeout>>
  >(new Map())
  const contextEncounterRef = useRef(contextEncounter)

  useEffect(() => {
    contextEncounterRef.current = contextEncounter
  }, [contextEncounter])

  useEffect(() => {
    const timers = pendingActionTimersRef.current
    const pendingIds = pendingActionIdsRef.current
    return () => {
      timers.forEach(timer => clearTimeout(timer))
      timers.clear()
      pendingIds.clear()
    }
  }, [])

  const [selectedActorId, setSelectedActorId] = useState<string | null>(null)
  const [selectedActorShot, setSelectedActorShot] = useState<number | null>(
    null
  )

  const setSelectedActor = useCallback(
    (actorId: string | null, shot: number | null) => {
      setSelectedActorId(actorId)
      setSelectedActorShot(shot)
    },
    []
  )

  // Clear selection only when switching to a different encounter
  useEffect(() => {
    if (contextEncounter && contextEncounter.id !== encounter.id) {
      setSelectedActorId(null)
      setSelectedActorShot(null)
    }
  }, [encounter.id, contextEncounter?.id])

  const encounterClient = useMemo<EncounterClient>(
    () => ({
      async spendShots(entity: Entity, shotCost: number) {
        const activeEncounter = contextEncounterRef.current
        if (!activeEncounter) {
          console.error("No encounter available")
          return
        }
        const actionId = generateActionId()
        pendingActionIdsRef.current.add(actionId)
        const cleanupTimer = setTimeout(() => {
          pendingActionIdsRef.current.delete(actionId)
          pendingActionTimersRef.current.delete(actionId)
        }, 10_000)
        pendingActionTimersRef.current.set(actionId, cleanupTimer)

        try {
          const response = await client.spendShots(
            activeEncounter,
            entity,
            shotCost,
            actionId
          )
          if (response.data) {
            dispatchEncounter({
              type: FormActions.UPDATE,
              name: "encounter",
              value: response.data as Encounter,
            })
          } else {
            throw new Error("No data in response")
          }
        } catch (err) {
          pendingActionIdsRef.current.delete(actionId)
          const timer = pendingActionTimersRef.current.get(actionId)
          if (timer) {
            clearTimeout(timer)
            pendingActionTimersRef.current.delete(actionId)
          }
          console.error("Error acting entity:", err)
          dispatchEncounter({
            type: FormActions.EDIT,
            name: "error",
            value: "Failed to update shot",
          })
        }
      },
    }),
    [client, dispatchEncounter]
  )

  // Subscribe directly to encounter WebSocket updates (avoids contextEncounter dependency loop)
  useEffect(() => {
    return subscribeToEntity("encounter", incoming => {
      const updated = incoming as Encounter | null
      if (
        !updated ||
        typeof updated !== "object" ||
        updated.id !== encounter.id
      ) {
        return
      }
      if (
        updated.action_id &&
        pendingActionIdsRef.current.has(updated.action_id)
      ) {
        pendingActionIdsRef.current.delete(updated.action_id)
        const timer = pendingActionTimersRef.current.get(updated.action_id)
        if (timer) {
          clearTimeout(timer)
          pendingActionTimersRef.current.delete(updated.action_id)
        }
        return
      }
      dispatchEncounter({
        type: FormActions.UPDATE,
        name: "encounter",
        value: updated,
      })
    })
  }, [encounter.id, subscribeToEntity, dispatchEncounter])

  // Compute sorted ID keys from live contextEncounter so dynamically added combatants fetch weapons/schticks
  const activeEncounterForAssociations = contextEncounter ?? encounter
  const { weaponIdsKey, schtickIdsKey } = useMemo(() => {
    const weaponIds = new Set<string>()
    const schtickIds = new Set<string>()
    activeEncounterForAssociations?.shots?.forEach(shot => {
      shot.characters?.forEach(character => {
        character.weapon_ids?.forEach(id => weaponIds.add(id))
        character.schtick_ids?.forEach(id => schtickIds.add(id))
      })
    })
    return {
      weaponIdsKey: Array.from(weaponIds).sort().join(","),
      schtickIdsKey: Array.from(schtickIds).sort().join(","),
    }
  }, [activeEncounterForAssociations])

  useEffect(() => {
    let cancelled = false

    async function fetchAssociations() {
      dispatchEncounter({
        type: FormActions.EDIT,
        name: "loading",
        value: true,
      })
      try {
        const [weaponsResponse, schticksResponse] = await Promise.all([
          weaponIdsKey
            ? client.getWeaponsBatch({
                per_page: 1000,
                ids: weaponIdsKey,
              })
            : Promise.resolve({ data: { weapons: [] } }),
          schtickIdsKey
            ? client.getSchticksBatch({
                per_page: 1000,
                ids: schtickIdsKey,
              })
            : Promise.resolve({ data: { schticks: [] } }),
        ])
        if (cancelled) return

        const weaponsMap: { [id: string]: Weapon } = Object.fromEntries(
          weaponsResponse.data.weapons.map((w: Weapon) => [w.id, w])
        )
        const schticksMap: { [id: string]: Schtick } = Object.fromEntries(
          schticksResponse.data.schticks.map((s: Schtick) => [s.id, s])
        )
        dispatchEncounter({
          type: FormActions.UPDATE,
          name: "weapons",
          value: weaponsMap,
        })
        dispatchEncounter({
          type: FormActions.UPDATE,
          name: "schticks",
          value: schticksMap,
        })
        dispatchEncounter({
          type: FormActions.EDIT,
          name: "error",
          value: null,
        })
      } catch (err) {
        if (cancelled) return
        console.error("Failed to load associations", err)
        dispatchEncounter({
          type: FormActions.EDIT,
          name: "error",
          value: "Failed to load associations",
        })
      } finally {
        if (!cancelled) {
          dispatchEncounter({
            type: FormActions.EDIT,
            name: "loading",
            value: false,
          })
        }
      }
    }

    fetchAssociations()
    return () => {
      cancelled = true
    }
  }, [client, encounter.id, weaponIdsKey, schtickIdsKey, dispatchEncounter])

  const contextValue = useMemo<EncounterContextType>(
    () => ({
      encounterState,
      dispatchEncounter,
      encounter: contextEncounter ?? encounter,
      weapons,
      schticks,
      loading,
      error,
      updateEncounter: updateEntity,
      deleteEncounter: deleteEntity,
      changeAndSaveEncounter: handleChangeAndSave,
      currentShot: currentShot ?? undefined,
      ec: encounterClient,
      selectedActorId,
      selectedActorShot,
      setSelectedActor,
    }),
    [
      encounterState,
      dispatchEncounter,
      contextEncounter,
      weapons,
      schticks,
      loading,
      error,
      updateEntity,
      deleteEntity,
      handleChangeAndSave,
      currentShot,
      encounterClient,
      selectedActorId,
      selectedActorShot,
      setSelectedActor,
    ]
  )

  return (
    <EncounterContext.Provider value={contextValue}>
      {children}
    </EncounterContext.Provider>
  )
}

/**
 * Hook to access encounter/fight state and actions.
 * Must be used within an EncounterProvider (typically on encounter play pages).
 *
 * @returns Encounter context with:
 * - `encounter` - Current encounter data with shots, characters, vehicles
 * - `weapons` - Map of weapon IDs to weapon data
 * - `schticks` - Map of schtick IDs to schtick data
 * - `currentShot` - The current shot number in the initiative order
 * - `ec.spendShots(entity, cost)` - Spend shots for a character/vehicle action
 * - `updateEncounter` / `deleteEncounter` - CRUD operations
 * - `selectedActorId` / `setSelectedActor` - Track selected character/vehicle
 *
 * @throws Error if used outside of EncounterProvider
 *
 * @example
 * ```tsx
 * const { encounter, ec, currentShot } = useEncounter()
 *
 * // Spend 3 shots for an attack
 * await ec.spendShots(character, 3)
 * ```
 */
export function useEncounter(): EncounterContextType {
  const context = useContext(EncounterContext)
  if (!context) {
    throw new Error("useEncounter must be used within an EncounterProvider")
  }
  return context
}
