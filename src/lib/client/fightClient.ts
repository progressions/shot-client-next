import { AxiosResponse } from "axios"
import { createBaseClient } from "@/lib/client/baseClient"
import type {
  Fight,
  FightsResponse,
  FightEvent,
  CacheOptions,
  Parameters_,
  Encounter,
  Entity,
} from "@/types"

interface ClientDependencies {
  jwt?: string
  api?: import("@/lib").Api
  apiV2: import("@/lib").ApiV2
  queryParams: typeof import("@/lib").queryParams
}

type FightRef = Fight | Encounter | { id: string } | string

export function createFightClient(deps: ClientDependencies) {
  const { apiV2, queryParams } = deps
  const {
    get,
    post,
    patch,
    delete: delete_,
    requestFormData,
  } = createBaseClient(deps)

  async function getEncounter(
    fight?: FightRef
  ): Promise<AxiosResponse<Encounter>> {
    return get(
      apiV2.encounters(fight as Fight | string),
      {},
      {
        cache: "no-store",
      }
    )
  }

  async function getFights(
    parameters: Parameters_ = {},
    cacheOptions: CacheOptions = {}
  ): Promise<AxiosResponse<FightsResponse>> {
    const query = queryParams(parameters)
    return get(`${apiV2.fights()}?${query}`, {}, cacheOptions)
  }

  async function getFight(
    fight: FightRef,
    cacheOptions: CacheOptions = {}
  ): Promise<AxiosResponse<Fight>> {
    const response = await get<{ fight?: Fight }>(
      apiV2.fights(fight as Fight | string),
      {},
      cacheOptions
    )
    return normalizeFightResponse(response)
  }

  async function createFight(
    formData: FormData
  ): Promise<AxiosResponse<Fight>> {
    const response = await requestFormData<{ fight?: Fight }>(
      "POST",
      `${apiV2.fights()}`,
      formData
    )
    return normalizeFightResponse(response)
  }

  async function updateFight(
    id: string,
    formData: FormData
  ): Promise<AxiosResponse<Fight>> {
    const response = await requestFormData<{ fight?: Fight }>(
      "PATCH",
      `${apiV2.fights({ id })}`,
      formData
    )
    return normalizeFightResponse(response)
  }

  async function touchFight(fight: FightRef): Promise<AxiosResponse<Fight>> {
    const response = await patch<{ fight?: Fight }>(
      `${apiV2.fights(fight as Fight | string)}/touch`
    )
    return normalizeFightResponse(response)
  }

  async function deleteFight(
    fight: FightRef,
    params = {}
  ): Promise<AxiosResponse<void>> {
    return delete_(apiV2.fights(fight as Fight | string), params)
  }

  async function getFightEvents(
    fight: FightRef,
    cacheOptions: CacheOptions = {}
  ): Promise<AxiosResponse<FightEvent[]>> {
    const response = await get<{ fight_events: FightEvent[] }>(
      apiV2.fightEvents(fight as Fight | string),
      {},
      cacheOptions
    )
    // Normalize response to return array directly
    return {
      ...response,
      data: response.data?.fight_events ?? [],
    } as AxiosResponse<FightEvent[]>
  }

  async function createFightEvent(
    fight: FightRef,
    fightEvent: FightEvent
  ): Promise<AxiosResponse<FightEvent>> {
    return post(apiV2.fightEvents(fight as Fight | string), {
      fight_event: fightEvent,
    })
  }

  async function spendShots(
    fight: FightRef,
    entity: Entity,
    shots: number,
    actionId?: string | null
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return patch(`${apiV2.encounters()}/${fightId}/act`, {
      shot_id: entity.shot_id,
      shots: shots,
      action_id: actionId,
    })
  }

  async function applyBoostAction(
    fight: FightRef,
    boosterId: string,
    targetId: string,
    boostType: "attack" | "defense",
    useFortune: boolean = false
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.encounters()}/${fightId}/apply_combat_action`, {
      action_type: "boost",
      booster_id: boosterId,
      target_id: targetId,
      boost_type: boostType,
      use_fortune: useFortune,
    })
  }

  async function applyCombatAction(
    fight: FightRef,
    characterUpdates: Array<{
      shot_id?: string
      character_id?: string
      vehicle_id?: string
      shot?: number
      wounds?: number
      count?: number
      impairments?: number
      defense?: number
      action_values?: Record<string, number>
      attributes?: Record<string, unknown>
      event?: {
        type: string
        description: string
        details?: Record<string, unknown>
      }
    }>
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.encounters()}/${fightId}/apply_combat_action`, {
      character_updates: characterUpdates,
    })
  }

  async function applyUpCheck(
    fight: FightRef,
    characterId: string,
    swerve: number,
    fortune: number = 0,
    success: boolean = false
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.encounters()}/${fightId}/apply_combat_action`, {
      action_type: "up_check",
      character_id: characterId,
      swerve: swerve,
      fortune: fortune,
      success: success,
    })
  }

  async function applyChaseAction(
    fight: FightRef,
    vehicleUpdates: Array<{
      vehicle_id: string
      target_vehicle_id?: string
      action_values?: Record<string, number | string>
      event?: {
        type: string
        description: string
        details?: Record<string, unknown>
      }
    }>
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.encounters()}/${fightId}/apply_chase_action`, {
      vehicle_updates: vehicleUpdates,
    })
  }

  async function updateInitiatives(
    fight: FightRef,
    shots: Array<{ id: string; shot: number }>
  ): Promise<AxiosResponse<Encounter>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return patch(`${apiV2.encounters()}/${fightId}/update_initiatives`, {
      shots,
    })
  }

  async function endFight(
    fight: FightRef,
    notes?: string
  ): Promise<AxiosResponse<Fight>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    const response = await patch<{ fight?: Fight }>(
      `${apiV2.fights({ id: fightId })}/end_fight`,
      notes ? { notes } : {}
    )
    return normalizeFightResponse(response)
  }

  async function resetFight(
    fight: FightRef,
    deleteEvents: boolean = false
  ): Promise<AxiosResponse<Fight>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    const response = await patch<{ fight?: Fight }>(
      `${apiV2.fights({ id: fightId })}/reset`,
      { delete_events: deleteEvents }
    )
    return normalizeFightResponse(response)
  }

  /**
   * Generate a magic link token for a character in an encounter.
   * This allows the character's owner to access the Player View without logging in.
   */
  async function generatePlayerViewToken(
    encounterId: string,
    characterId: string
  ): Promise<
    AxiosResponse<{
      id: string
      token: string
      url: string
      expires_at: string
      fight_id: string
      character_id: string
      user_id: string
    }>
  > {
    return post(apiV2.playerTokens(encounterId), { character_id: characterId })
  }

  /**
   * List valid (unexpired, unused) magic link tokens for an encounter.
   * Returns existing tokens that can be shared with players.
   */
  async function listPlayerViewTokens(encounterId: string): Promise<
    AxiosResponse<{
      tokens: Array<{
        id: string
        token: string
        url: string
        expires_at: string
        fight_id: string
        character_id: string
        user_id: string
      }>
    }>
  > {
    return get(apiV2.playerTokens(encounterId))
  }

  /**
   * Update a shot's location by location ID.
   * Used for drag-and-drop in the Locations panel.
   * Pass null as locationId to remove the shot from any location.
   */
  async function updateShotLocationById(
    fightId: string,
    shotId: string,
    locationId: string | null
  ): Promise<AxiosResponse<{ success: boolean }>> {
    return patch(`${apiV2.fights({ id: fightId })}/shots/${shotId}`, {
      shot: { location_id: locationId },
    })
  }

  async function getSoloStatus(
    fight: FightRef
  ): Promise<AxiosResponse<{ running: boolean }>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return get(
      `${apiV2.fights({ id: fightId })}/solo/status`,
      {},
      { cache: "no-store" }
    )
  }

  async function startSoloFight(
    fight: FightRef
  ): Promise<AxiosResponse<Record<string, unknown>>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.fights({ id: fightId })}/solo/start`)
  }

  async function stopSoloFight(
    fight: FightRef
  ): Promise<AxiosResponse<Record<string, unknown>>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.fights({ id: fightId })}/solo/stop`)
  }

  async function advanceSoloFight(
    fight: FightRef
  ): Promise<AxiosResponse<Record<string, unknown>>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.fights({ id: fightId })}/solo/advance`)
  }

  async function takeSoloAction(
    fight: FightRef,
    payload: {
      action_type: "attack" | "defend" | "stunt"
      target_id?: string
      character_id: string
    }
  ): Promise<AxiosResponse<Record<string, unknown>>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return post(`${apiV2.fights({ id: fightId })}/solo/action`, payload)
  }

  function normalizeFightResponse(
    response: AxiosResponse<{ fight?: Fight }>
  ): AxiosResponse<Fight> {
    const fightData =
      response.data?.fight ?? (response.data as unknown as Fight)
    ;(response as AxiosResponse<Fight>).data = fightData
    return response as AxiosResponse<Fight>
  }

  return {
    getEncounter,
    getFights,
    getFight,
    createFight,
    updateFight,
    touchFight,
    deleteFight,
    getFightEvents,
    createFightEvent,
    spendShots,
    applyBoostAction,
    applyCombatAction,
    applyUpCheck,
    applyChaseAction,
    updateInitiatives,
    endFight,
    resetFight,
    generatePlayerViewToken,
    listPlayerViewTokens,
    updateShotLocationById,
    getSoloStatus,
    startSoloFight,
    stopSoloFight,
    advanceSoloFight,
    takeSoloAction,
  }
}
