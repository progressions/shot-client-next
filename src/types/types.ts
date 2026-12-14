/**
 * Legacy types.ts file - maintained for backward compatibility
 *
 * This file now re-exports types from the new organized structure:
 * - API types from api.ts
 * - UI types from ui.ts
 * - Plus some types that remain here for now
 */

import type { ActionValues } from "./character"

// Re-export API types
export type {
  ServerErrorResponse,
  ApiErrorResponse,
  HttpError,
  ConfirmationResponse,
  CampaignCableData,
  CableData,
  FightChannelMessage,
  LocationEventPayload,
  LocationDeletedPayload,
  ShotLocationChangedPayload,
  Viewer,
  SessionData,
  NotionPage,
  ParametersType,
  QueryType,
} from "./api"

// Re-export UI types
export type {
  EditorChangeEvent,
  Toast,
  Severity,
  OptionType,
  FilterParametersType,
  InputParametersType,
  PasswordWithConfirmation,
  CharacterFilter,
  ErrorMessages,
  ImagePosition,
  Location,
  Shot,
  Archetype,
  VehicleArchetype,
  WeaponCategory,
  SchtickCategory,
  SchtickPath,
  Invitation,
  FightEvent,
  ShotType,
  CollectionKey,
  CollectionItemMap,
  BaseEntity,
  HasCollection,
} from "./ui"

// Re-export resource types
export type {
  Entity,
  Character,
  User,
  Campaign,
  Fight,
  Site,
  Vehicle,
  Faction,
  Juncture,
  Party,
  Weapon,
  Schtick,
  CharacterType,
  Person,
  ActionValues,
  SkillValues,
  Advancement,
  ChaseRelationship,
  VehicleDescriptionValues,
} from "./resources"
export { VehicleDescriptionKeys } from "./resources"

// Re-export default factory data used across tests and services
export {
  defaultCharacter,
  defaultVehicle,
  defaultFight,
  defaultWeapon,
  defaultSchtick,
  defaultUser,
  defaultCampaign,
  defaultParty,
  defaultFaction,
  defaultSwerve,
} from "./defaults"

// Re-export character enums
export { CharacterTypes } from "./character"

// Types that remain in this file for now
export type Position = "near" | "far"
export type ExplodingDiceRolls = [number[], number]

export interface AttackRoll {
  boxcars: boolean
  swerve: number
  actionResult: number
  wayAwfulFailure: boolean
  outcome?: number
  success?: boolean
  smackdown?: number
  wounds?: number
}

export interface CharacterJson {
  name: string
  type: import("./resources").CharacterType
  description: string
  mainAttack: string
  attackValue: number
  defense: number
  toughness: number
  speed: number
  fortune: number
  damage?: number
  nicknames?: string
  age?: string
  height?: string
  weight?: string
  hairColor?: string
  eyeColor?: string
  styleOfDress?: string
  appearance?: string
  melodramaticHook?: string
  task: string
  keywords: string[]
  skills: string[]
  weapons: string[]
  schticks: string[]
  summary: string
  wealth: number
  created_at: string
  juncture: string
  faction: string
  campaign: string
  color: string
  active: boolean
}

export interface VehicleActionValues extends ActionValues {
  Acceleration?: number
  Handling?: number
  Squeal?: number
  Maneuverability?: number
  TopSpeed?: number
  Frame?: number
  Crunch?: number
  "Chase Points"?: number
  "Condition Points"?: number
  Position?: string
  Pursuer?: string
}

export interface VehicleDescription {
  passengers: number
  cargo_capacity: string
  cost: number
  fuel_type: string
  mpg: number
  availability: string
  notes: string
}

// Game roll structure
export interface Swerve {
  result: number
  positiveRolls?: number[]
  negativeRolls?: number[]
  positive: number | null
  negative: number | null
  boxcars: boolean
}

export interface FormStateData {
  drawerOpen: boolean
  edit?: boolean
  currentChar?: import("./resources").Character
  showDeleteDialog?: boolean
  saving?: boolean
  errors?: { [key: string]: string }
  success?: string
  edited?: boolean
}

export interface MetaType {
  [key: string]: number
}

export type { PaginationMeta, BackendErrorResponse } from "./responses"

export interface CacheRefreshType {
  [key: string]: string
}
