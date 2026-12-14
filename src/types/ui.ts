import type { User } from "@/types/resources"

/**
 * UI Component Types
 * Types specific to UI components, forms, and user interface elements
 */

export interface EditorChangeEvent {
  target: {
    name: string
    value: string
  }
}

export interface Toast {
  open: boolean
  message: string
  severity: "success" | "error" | "warning" | "info"
}

export type Severity = "error" | "info" | "success" | "warning"

/**
 * Form and Input Types
 */

export interface OptionType {
  inputValue: string
}

export interface FilterParametersType {
  getOptionLabel: (option: string | OptionType) => string
  inputValue: string
}

export interface InputParametersType {
  [key: string]: unknown
}

export interface PasswordWithConfirmation {
  password: string
  password_confirmation: string
}

export interface CharacterFilter {
  type: string | null
  name: string | null
}

export interface ErrorMessages {
  [key: string]: string
}

/**
 * Autocomplete and Selection Types
 */

export interface AutocompleteOption {
  id: string
  name: string
  label?: string
  value?: string | number | boolean | null
}

/**
 * Image and Position Types
 */

export interface ImagePosition {
  context: string
  x_position: number
  y_position: number
}

/**
 * Game UI Specific Types
 */

/**
 * Shot data nested within a Location response.
 * Contains minimal character/vehicle info for display in location zones.
 */
export interface LocationShot {
  id: string
  shot: number | null
  count?: number
  color?: string
  impairments?: number
  location_id?: string
  character_id?: string
  vehicle_id?: string
  character?: {
    id?: string
    name?: string
    image_url?: string
    character_type?: string
    faction?: string
    count?: number
    color?: string
  }
  vehicle?: {
    id?: string
    name?: string
    image_url?: string
    color?: string
  }
}

/**
 * Location represents a named area within a fight or site.
 * Characters and vehicles can be assigned to locations during combat.
 */
export interface Location {
  id?: string
  name: string
  description?: string
  color?: string
  image_url?: string
  fight_id?: string
  site_id?: string
  copied_from_location_id?: string
  /** X position for visual layout (pixels) */
  position_x?: number
  /** Y position for visual layout (pixels) */
  position_y?: number
  /** Width for visual layout (pixels) */
  width?: number
  /** Height for visual layout (pixels) */
  height?: number
  /** Shots (characters/vehicles) assigned to this location */
  shots?: LocationShot[]
  created_at?: string
  updated_at?: string
}

/**
 * LocationConnection represents a visual connection between two locations.
 * Used to show paths/relationships between zones in canvas mode.
 */
export interface LocationConnection {
  id?: string
  fight_id?: string
  from_location_id: string
  to_location_id: string
  /** If true, the connection goes both ways */
  bidirectional?: boolean
  /** Optional label to display on the connection line */
  label?: string
  created_at?: string
  updated_at?: string
}

/**
 * Response from set_location endpoint
 */
export interface SetLocationResponse {
  shot: ShotWithLocation
  created: boolean
}

/**
 * Shot data returned from set_location endpoint
 */
export interface ShotWithLocation {
  id: string
  shot: number
  position?: number
  count?: number
  color?: string
  impairments?: number
  location?: string
  location_id?: string
  location_data?: Location
  was_rammed_or_damaged?: boolean
  fight_id: string
  character_id?: string
  vehicle_id?: string
  driver_id?: string
  driving_id?: string
  character?: { id: string; name: string }
  vehicle?: { id: string; name: string }
}

export interface ShotDetails {
  character?: import("./character").Character
  vehicle?: import("./resources").Vehicle
}

export interface Shot {
  id?: string
  shot: number | null
  position?: number
  uniqueIndex?: number
  shot_details?: ShotDetails
  characters?: import("./character").Character[]
  vehicles?: import("./resources").Vehicle[]
  character?: import("./character").Character
  vehicle?: import("./resources").Vehicle
  character_id?: string | null
  vehicle_id?: string | null
  driver_id?: string | null
  driving_id?: string | null
  count?: number
  color?: string
  impairments?: number
  current_shot?: number | string | null
  location?: string | null
  location_id?: string | null
  location_data?: Location | null
  was_rammed_or_damaged?: boolean
  fight_id?: string
}

export type Archetype = string
export type WeaponCategory = string
export type SchtickCategory = string
export type SchtickPath = string

export interface VehicleArchetype {
  name: string
  Acceleration: number
  Handling: number
  Squeal: number
  Frame: number
  Crunch: number
}

/**
 * Invitation System Types
 */

export interface Invitation {
  id?: string
  email?: string
  campaign_id?: string
  user_id?: string | null
  campaign?: import("./resources").Campaign
  gamemaster?: User
  user?: User
  pending_user?: User
  redeemed?: boolean
  redeemed_at?: string | null
  created_at?: string
  updated_at?: string
  entity_class?: string
}

/**
 * Fight Event Types
 */

export interface FightEvent {
  id?: string
  fight_id?: string
  event_type: string
  description: string
  details?: object
  created_at?: string
}

/**
 * Complex Game State Types
 */

export type ShotType = [number, import("./resources").Character[]]

/**
 * Collection and Entity Management Types
 */

// Union type of possible collection keys (matches autocompleteMap and badgeMap in ListManager)
export type CollectionKey =
  | "characters"
  | "parties"
  | "junctures"
  | "sites"
  | "weapons"
  | "factions"
  | "schticks"

// Maps each collection key to its corresponding item type
export interface CollectionItemMap {
  characters: import("./resources").Character
  parties: import("./resources").Party
  junctures: import("./resources").Juncture
  sites: import("./resources").Site
  weapons: import("./resources").Weapon
  factions: import("./resources").Faction
  schticks: import("./resources").Schtick
}

/**
 * Generic Entity Types
 */

type EntityReturnValue =
  | string
  | string[]
  | boolean
  | number
  | number[]
  | import("./resources").Entity
  | import("./resources").Entity[]
  | null
  | undefined
  | Invitation
  | Invitation[]
  | FightEvent
  | FightEvent[]
  | import("./resources").Advancement
  | import("./resources").Advancement[]
  | ErrorMessages
  | Shot
  | Shot[]
  | ShotType
  | ShotType[]
  | Location
  | Location[]
  | LocationConnection
  | LocationConnection[]
  | import("./resources").CharacterEffect
  | import("./resources").CharacterEffect[]
  | import("./resources").CharacterEffects
  | import("./resources").VehicleActionValues
  | import("./resources").ActionValues
  | import("./resources").SkillValues
  | import("./resources").PartySlot
  | import("./resources").PartySlot[]
  | import("./resources").ChaseRelationship
  | import("./resources").ChaseRelationship[]
  | ImagePosition
  | ImagePosition[]
  | import("./resources").Effect
  | import("./resources").Effect[]
  | import("@/lib/onboarding").OnboardingProgress
  | Record<string, unknown>

export interface BaseEntity {
  [key: string]: EntityReturnValue
  id: string
  name: string
  image_url?: string | null
  created_at?: string
  updated_at?: string
  image_positions?: ImagePosition[]
  entity_class?: string
  at_a_glance?: boolean
  active?: boolean
  task?: boolean
  shot_id?: string
  faction?: import("./resources").Faction | null
  faction_id?: string | null
}

// Generic interface for entities that have a specific collection
export interface HasCollection<K extends CollectionKey> extends BaseEntity {
  [key: string]: EntityReturnValue // Allows additional properties to avoid conflicts with existing types
  collectionItems?: CollectionItemMap[K][] // e.g., entity.collectionItems is Character[] for K="characters"
  collectionIds?: string[] // e.g., entity.collectionIds is string[] for characters_ids
}

/**
 * Confirmation Dialog Types
 */

export interface ConfirmOptions {
  /** Dialog title - defaults to "Confirm" */
  title?: string
  /** Dialog message/content */
  message: string
  /** Confirm button text - defaults to "Confirm" */
  confirmText?: string
  /** Cancel button text - defaults to "Cancel" */
  cancelText?: string
  /** Confirm button color variant - defaults to "primary" */
  confirmColor?: "primary" | "error" | "warning" | "success"
  /** Makes dialog more prominent for destructive actions */
  destructive?: boolean
}

export interface ConfirmState {
  open: boolean
  options: ConfirmOptions
  resolve: ((value: boolean) => void) | null
}

export const defaultConfirmOptions: ConfirmOptions = {
  title: "Confirm",
  message: "",
  confirmText: "Confirm",
  cancelText: "Cancel",
  confirmColor: "primary",
  destructive: false,
}

export const defaultConfirmState: ConfirmState = {
  open: false,
  options: defaultConfirmOptions,
  resolve: null,
}
