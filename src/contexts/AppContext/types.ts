/**
 * AppContext Types
 *
 * Type definitions for the application context including authentication,
 * campaign management, and real-time subscriptions.
 *
 * @module contexts/AppContext/types
 */

import type { ActionDispatch } from "react"
import type { Client } from "@/lib"
import type { User, Campaign, CampaignCableData } from "@/types"
import type { UserStateAction, UserStateType } from "@/reducers"
import type { ChannelSubscription } from "@/lib/client/websocketClient"

/**
 * Callback function for entity update subscriptions.
 * Called when an entity is updated via WebSocket.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type EntityUpdateCallback<T = any> = (data: T) => void

/**
 * Notification data received from WebSocket.
 */
export interface NotificationWebSocketData {
  id: string
  type: string
  title: string
  message: string | null
  created_at: string
  payload?: Record<string, unknown>
}

/**
 * Type guard to validate notification data structure from WebSocket.
 */
export function isValidNotificationData(
  data: unknown
): data is NotificationWebSocketData {
  if (!data || typeof data !== "object") return false
  const obj = data as Record<string, unknown>
  return (
    typeof obj.id === "string" &&
    typeof obj.type === "string" &&
    typeof obj.title === "string" &&
    (obj.message === null || typeof obj.message === "string") &&
    typeof obj.created_at === "string"
  )
}

/**
 * Callback function for notification subscriptions.
 * Called when a new notification arrives via WebSocket.
 */
export type NotificationCallback = (
  notification: NotificationWebSocketData
) => void

/**
 * Main application context type providing global state and services.
 * Includes authentication, campaign management, and real-time subscriptions.
 */
export interface AppContextType {
  /** API client instance for making backend requests */
  client: Client
  /** Current JWT token for authentication */
  jwt: string
  /** Current authenticated user */
  user: User
  /** Currently active campaign (null if none selected) */
  campaign: Campaign | null
  /** WebSocket subscription for real-time campaign updates */
  subscription:
    | ChannelSubscription
    | { disconnect?: () => void; unsubscribe?: () => void }
    | null
  /** Latest data received from campaign WebSocket channel */
  campaignData: CampaignCableData | null
  /** User reducer state for advanced state management */
  currentUserState: UserStateType
  /** Dispatch function for user state updates */
  dispatchCurrentUser: ActionDispatch<[action: UserStateAction]>
  /** Switch to a different campaign, persists to localStorage */
  setCurrentCampaign: (camp: Campaign | null) => Promise<Campaign | null>
  /** Update campaign state without API call (for local updates) */
  updateCampaign: (updates: Partial<Campaign>) => void
  /** Subscribe to real-time updates for an entity type */
  subscribeToEntity: (
    entityType: string,
    callback: EntityUpdateCallback
  ) => () => void
  /** Subscribe to real-time notification updates */
  subscribeToNotifications: (callback: NotificationCallback) => () => void
  /** Re-fetch current user data from backend */
  refreshUser: () => Promise<void>
  /** True while initial user data is loading */
  loading: boolean
  /** Error message if user loading failed */
  error: string | null
  /** True if user has an active campaign */
  hasCampaign: boolean
}

/**
 * Props for the AppProvider component.
 */
export interface AppProviderProps {
  children: React.ReactNode
  initialUser?: User | null
}
