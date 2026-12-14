import type { BaseEntity, Shot } from "./ui"
import type { Character } from "./character"
import type { Vehicle, Effect } from "./resources"

export type { Shot }

export type EncounterVehicle = Vehicle & {
  shot_id: string
  current_shot: number | string
}

export type EncounterCharacter = Character & {
  shot_id: string
  current_shot: number | string
}

export type Encounter = BaseEntity & {
  sequence: number
  description: string | null
  shots: Shot[]
  action_id?: string
  effects?: Effect[]
  character_effects?: import("./resources").CharacterEffects
  vehicle_effects?: import("./resources").CharacterEffects
  character_ids?: string[]
  vehicle_ids?: string[]
  started_at: string | null
  ended_at: string | null
  season?: number | null
  session?: number | null
  image_url: string | null
  solo_mode?: boolean
  solo_player_character_ids?: string[]
  solo_behavior_type?: "simple" | "ai"
}
