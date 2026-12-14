"use client"

/**
 * AppContext - Global Application State Management
 *
 * Provides centralized state management for the entire application including:
 * - User authentication and JWT token management
 * - Current campaign selection and persistence
 * - Real-time WebSocket subscriptions via Phoenix Channels
 * - API client access
 *
 * Exports three specialized hooks for different use cases:
 * - `useApp()` - Full context access (user, campaign, client, loading state)
 * - `useClient()` - API client and authentication state
 * - `useCampaign()` - Campaign state and WebSocket subscriptions
 *
 * @module contexts/AppContext
 */

import { createContext, useContext, useMemo, useState } from "react"
import { Client } from "@/lib"
import {
  defaultUser,
  defaultCampaign,
  type Campaign,
  type CampaignCableData,
} from "@/types"
import { initialUserState } from "@/reducers"
import type { AppContextType, AppProviderProps } from "./types"
import { useCampaignState } from "./hooks/useCampaignState"
import { useWebSocketSubscriptions } from "./hooks/useWebSocketSubscriptions"
import { useAuthState } from "./hooks/useAuthState"

type AuthClientContextType = Pick<
  AppContextType,
  | "client"
  | "jwt"
  | "user"
  | "loading"
  | "error"
  | "currentUserState"
  | "dispatchCurrentUser"
  | "refreshUser"
>

type CampaignContextType = Pick<
  AppContextType,
  | "campaign"
  | "setCurrentCampaign"
  | "updateCampaign"
  | "hasCampaign"
  | "subscription"
  | "subscribeToEntity"
  | "subscribeToNotifications"
>

const defaultAuthClientContext: AuthClientContextType = {
  client: Client(),
  jwt: "",
  user: defaultUser,
  loading: true,
  error: null,
  currentUserState: initialUserState,
  dispatchCurrentUser: () => {},
  refreshUser: async () => {},
}

const defaultCampaignContext: CampaignContextType = {
  campaign: null,
  setCurrentCampaign: async (camp: Campaign | null) => camp || defaultCampaign,
  updateCampaign: () => {},
  hasCampaign: false,
  subscription: null,
  subscribeToEntity: () => () => {},
  subscribeToNotifications: () => () => {},
}

const AuthClientContext = createContext<AuthClientContextType>(
  defaultAuthClientContext
)
const CampaignStateContext = createContext<CampaignContextType>(
  defaultCampaignContext
)
const CampaignDataContext = createContext<CampaignCableData | null>(null)

/**
 * Application context provider.
 *
 * Splits auth/client, campaign state/subscriptions, and rapidly changing WebSocket
 * campaignData into separate memoized contexts so `useClient()` consumers never
 * re-render on WebSocket broadcasts.
 */
export function AppProvider({ children, initialUser }: AppProviderProps) {
  // Campaign state - managed at top level for cross-hook access
  const [campaign, setCampaign] = useState<Campaign | null>(defaultCampaign)
  const [error, setError] = useState<string | null>(null)

  // Authentication state and initial data fetch
  const auth = useAuthState({
    initialUser,
    setCampaign,
  })

  // Campaign management (setCurrentCampaign, updateCampaign)
  const campaignState = useCampaignState({
    userId: auth.user.id,
    client: auth.client,
    campaign,
    setCampaign,
    setError,
  })

  // WebSocket subscriptions
  const ws = useWebSocketSubscriptions({
    userId: auth.user.id,
    campaignId: campaign?.id,
    client: auth.client,
    setCampaign,
    loading: auth.loading,
  })

  const hasCampaign = Boolean(campaign?.id && campaign.id.trim() !== "")
  const combinedError = auth.error || error

  const authClientValue = useMemo<AuthClientContextType>(
    () => ({
      client: auth.client,
      jwt: auth.jwt || "",
      user: auth.user,
      loading: auth.loading,
      error: combinedError,
      currentUserState: auth.state,
      dispatchCurrentUser: auth.dispatch,
      refreshUser: auth.refreshUser,
    }),
    [
      auth.client,
      auth.jwt,
      auth.user,
      auth.loading,
      combinedError,
      auth.state,
      auth.dispatch,
      auth.refreshUser,
    ]
  )

  const campaignValue = useMemo<CampaignContextType>(
    () => ({
      campaign,
      setCurrentCampaign: campaignState.setCurrentCampaign,
      updateCampaign: campaignState.updateCampaign,
      hasCampaign,
      subscription: ws.subscription,
      subscribeToEntity: ws.subscribeToEntity,
      subscribeToNotifications: ws.subscribeToNotifications,
    }),
    [
      campaign,
      campaignState.setCurrentCampaign,
      campaignState.updateCampaign,
      hasCampaign,
      ws.subscription,
      ws.subscribeToEntity,
      ws.subscribeToNotifications,
    ]
  )

  return (
    <AuthClientContext.Provider value={authClientValue}>
      <CampaignStateContext.Provider value={campaignValue}>
        <CampaignDataContext.Provider value={ws.campaignData}>
          {children}
        </CampaignDataContext.Provider>
      </CampaignStateContext.Provider>
    </AuthClientContext.Provider>
  )
}

/**
 * Hook to access the full application context.
 */
export function useApp(): AppContextType {
  const auth = useContext(AuthClientContext)
  const camp = useContext(CampaignStateContext)
  const campaignData = useContext(CampaignDataContext)
  return useMemo(
    () => ({
      ...auth,
      ...camp,
      campaignData,
    }),
    [auth, camp, campaignData]
  )
}

/**
 * Hook to access the API client and authentication state.
 * Subscribes ONLY to AuthClientContext, so consumers do NOT re-render on
 * campaign or WebSocket campaignData updates.
 */
export function useClient() {
  const { client, jwt, user, currentUserState, dispatchCurrentUser } =
    useContext(AuthClientContext)
  return useMemo(
    () => ({ client, jwt, user, currentUserState, dispatchCurrentUser }),
    [client, jwt, user, currentUserState, dispatchCurrentUser]
  )
}

/**
 * Hook to access campaign state and entity/notification subscription helpers
 * WITHOUT re-rendering on every incoming WebSocket campaignData tick.
 */
export function useCampaignStateContext() {
  return useContext(CampaignStateContext)
}

/**
 * Hook to access campaign state and real-time subscriptions (including campaignData).
 */
export function useCampaign() {
  const camp = useContext(CampaignStateContext)
  const campaignData = useContext(CampaignDataContext)
  return useMemo(
    () => ({
      campaign: camp.campaign,
      subscription: camp.subscription,
      campaignData,
      setCurrentCampaign: camp.setCurrentCampaign,
      updateCampaign: camp.updateCampaign,
      subscribeToEntity: camp.subscribeToEntity,
      subscribeToNotifications: camp.subscribeToNotifications,
    }),
    [camp, campaignData]
  )
}
