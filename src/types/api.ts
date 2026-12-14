import type {
  Adventure,
  Campaign,
  Character,
  User,
  Fight,
  Site,
  Vehicle,
  Faction,
  Juncture,
  Party,
  Weapon,
  Schtick,
} from "@/types/resources"
import type { CharacterJson } from "@/types/types"
import type { Location, LocationConnection } from "@/types/ui"

export type ID = string | { id?: string }

export interface CacheOptions {
  cache?: "default" | "no-store" | "force-cache"
  revalidate?: number
  skipEtag?: boolean
}

export type Parameters_ = Record<string, unknown>

/**
 * API Response Types
 * Types related to API communication, error handling, and server responses
 */

export interface ServerErrorResponse {
  errors: Partial<Record<string, string[]>>
}

export interface ApiErrorResponse {
  error?: string
  errors?: string[] | Record<string, string>
  message?: string
  has_account?: boolean
  field?: string
}

export interface HttpError extends Error {
  response?: {
    status: number
    data: ApiErrorResponse
  }
}

export interface ConfirmationResponse {
  message: string
  user?: User
  token?: string
  campaign_id?: string
  error?: string
  errors?: string[]
}

/**
 * WebSocket and Cable Types
 * Types for real-time communication via ActionCable
 */

export interface CampaignCableData {
  adventure?: Adventure | null
  fight?: Fight | null
  encounter?: Fight | import("./encounters").Encounter | null
  character?: Character | null
  campaign?: Campaign | null
  user?: User | null
  vehicle?: Vehicle | null
  faction?: Faction | null
  juncture?: Juncture | null
  party?: Party | null
  site?: Site | null
  weapon?: Weapon | null
  schtick?: Schtick | null
  adventures?: Adventure[] | string | null
  campaigns?: Campaign[] | string | null
  fights?: Fight[] | string | null
  junctures?: Juncture[] | string | null
  factions?: Faction[] | string | null
  characters?: Character[] | string | null
  vehicles?: Vehicle[] | string | null
  parties?: Party[] | string | null
  sites?: Site[] | string | null
  schticks?: Schtick[] | string | null
  weapons?: Weapon[] | string | null
  users?: User[] | string | null
  // Media library reload signal
  images?: string | null
  // Notion sync log reload signal
  notion_sync_logs?: string | null
  character_id?: string
  // Locations update from WebSocket (array of Location objects)
  locations?: Location[] | null
  location_connections?: LocationConnection[] | null
  // Fight ID for locations update (to match with correct fight)
  fight_id?: string
  // Seeding status fields for real-time updates
  seeding_status?: string | null
  campaign_id?: string
  images_total?: number
  images_completed?: number
  // Solo mode real-time events
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  solo_npc_action?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  solo_initiative?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  solo_player_action?: any
  status?: string
  json?: string
  error?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export interface CableData {
  status?:
    | "preview_ready"
    | "character_ready"
    | "credit_exhausted"
    | "error"
    | string
  json?: string
  character?: Character
  error?: string
}

export interface FightChannelMessage {
  fight?: "updated" | Fight
  users?: Viewer[]
  // Location-related events for real-time sync
  location_created?: LocationEventPayload
  location_updated?: LocationEventPayload
  location_deleted?: LocationDeletedPayload
  shot_location_changed?: ShotLocationChangedPayload
}

/**
 * Payload for location created/updated events
 */
export interface LocationEventPayload {
  location: Location
  timestamp: string
}

/**
 * Payload for location deleted event
 */
export interface LocationDeletedPayload {
  location_id: string
  timestamp: string
}

/**
 * Payload for shot location changed event.
 *
 * Contains the Location model reference (location_id, location_name).
 */
export interface ShotLocationChangedPayload {
  shot_id: string
  /** ID of the Location model record, or null if unset */
  location_id: string | null
  /** Name from the Location model, or null if no location set */
  location_name: string | null
  timestamp: string
}

export interface Viewer {
  id: string
  first_name?: string
  last_name?: string
  name: string
  image_url?: string | null
}

/**
 * Authentication and Session Types
 */

export interface SessionData {
  authorization: object
  user?: User
}

/**
 * External Service Types
 */

export interface NotionPage {
  id: string
  title: string
  url?: string
}

/**
 * URL and Query Parameter Types
 */

export interface ParametersType {
  [key: string]: string
  id: string
}

export interface QueryType {
  [key: string]: string | undefined
  confirmation_token?: string
  reset_password_token?: string
}
