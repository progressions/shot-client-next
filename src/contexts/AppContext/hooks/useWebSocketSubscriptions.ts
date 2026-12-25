/**
 * useWebSocketSubscriptions Hook
 *
 * Internal hook for managing WebSocket subscriptions to Phoenix Channels.
 *
 * @module contexts/AppContext/hooks/useWebSocketSubscriptions
 */

import { useState, useCallback, useEffect, useRef } from "react"
import type { Client } from "@/lib"
import { defaultCampaign, type Campaign, type CampaignCableData } from "@/types"
import type { ChannelSubscription } from "@/lib/client/websocketClient"
import {
  isValidNotificationData,
  type EntityUpdateCallback,
  type NotificationCallback,
} from "../types"

interface UseWebSocketSubscriptionsResult {
  subscription: ChannelSubscription | null
  campaignData: CampaignCableData | null
  subscribeToEntity: (
    entityType: string,
    callback: EntityUpdateCallback
  ) => () => void
  subscribeToNotifications: (callback: NotificationCallback) => () => void
}

interface UseWebSocketSubscriptionsProps {
  userId: string
  campaignId: string | undefined
  client: Client
  setCampaign: React.Dispatch<React.SetStateAction<Campaign | null>>
  /** When true, WebSocket subscription is deferred until loading completes.
   * This prevents subscribing with stale cached campaign data before the API
   * confirms the actual current campaign. */
  loading?: boolean
}

/**
 * Internal hook for WebSocket subscription management.
 *
 * Handles:
 * - CampaignChannel subscription for real-time campaign updates
 * - UserChannel subscription for campaign list updates
 * - Entity update callback registry
 * - Campaign data processing and distribution
 *
 * @param props - Configuration including userId, campaignId, client, and campaign setter
 * @returns WebSocket state and subscription function
 */
const isDev = process.env.NODE_ENV === "development"

function wsDebugLog(...args: unknown[]) {
  if (isDev) {
    console.debug(...args)
  }
}

export function useWebSocketSubscriptions({
  userId,
  campaignId,
  client,
  setCampaign,
  loading = false,
}: UseWebSocketSubscriptionsProps): UseWebSocketSubscriptionsResult {
  const [subscription, setSubscription] = useState<ChannelSubscription | null>(
    null
  )
  const [campaignData, setCampaignData] = useState<CampaignCableData | null>(
    null
  )
  const entityUpdateCallbacks = useRef<Map<string, Set<EntityUpdateCallback>>>(
    new Map()
  )
  const notificationCallbacks = useRef<Set<NotificationCallback>>(new Set())
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const dispatchIncomingCampaignData = useCallback(
    (data: CampaignCableData) => {
      // Handle partial campaign updates from WebSocket immediately
      if (
        data.campaign &&
        typeof data.campaign === "object" &&
        "id" in data.campaign
      ) {
        const incomingCampaign = data.campaign as Campaign
        setCampaign(prev => {
          if (!prev) return prev
          if (incomingCampaign.id === prev.id) {
            return { ...prev, ...incomingCampaign }
          }
          return prev
        })
      }

      // Invoke fight_id callbacks first so dependent location/connection callbacks
      // always filter against the current payload's fight_id regardless of key ordering
      if ("fight_id" in data) {
        const fightIdCallbacks = entityUpdateCallbacks.current.get("fight_id")
        if (fightIdCallbacks && fightIdCallbacks.size > 0) {
          fightIdCallbacks.forEach(callback => {
            try {
              callback(data.fight_id)
            } catch (error) {
              console.error("Error in fight_id callback:", error)
            }
          })
        }
      }

      // Invoke registered entity callbacks directly (avoids an extra render bounce)
      Object.entries(data).forEach(([key, value]) => {
        if (key === "fight_id") return
        const callbacks = entityUpdateCallbacks.current.get(key)
        if (callbacks && callbacks.size > 0) {
          callbacks.forEach(callback => {
            try {
              callback(value)
            } catch (error) {
              console.error(`Error in ${key} callback:`, error)
            }
          })
        }
      })

      // Update campaignData for legacy consumers reading campaignData directly
      setCampaignData(prev => ({ ...prev, ...data }))

      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current)
      }
      clearTimerRef.current = setTimeout(() => {
        setCampaignData(null)
        clearTimerRef.current = null
      }, 1000)
    },
    [setCampaign]
  )

  useEffect(() => {
    return () => {
      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current)
      }
    }
  }, [])

  const subscribeToEntity = useCallback(
    (entityType: string, callback: EntityUpdateCallback) => {
      if (!entityUpdateCallbacks.current.has(entityType)) {
        entityUpdateCallbacks.current.set(entityType, new Set())
      }
      entityUpdateCallbacks.current.get(entityType)!.add(callback)

      return () => {
        entityUpdateCallbacks.current.get(entityType)?.delete(callback)
        if (entityUpdateCallbacks.current.get(entityType)?.size === 0) {
          entityUpdateCallbacks.current.delete(entityType)
        }
      }
    },
    []
  )

  const subscribeToNotifications = useCallback(
    (callback: NotificationCallback) => {
      notificationCallbacks.current.add(callback)
      return () => {
        notificationCallbacks.current.delete(callback)
      }
    },
    []
  )

  // CampaignChannel subscription
  useEffect(() => {
    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : "unknown"

    if (
      loading ||
      !userId ||
      !campaignId ||
      campaignId === defaultCampaign.id
    ) {
      wsDebugLog("[AppContext] Skipping CampaignChannel subscription", {
        currentPath,
        userId,
        campaignId,
        loading,
      })
      return
    }

    const subscriptionId = `${campaignId}-${currentPath.replace(/\//g, "-")}`
    wsDebugLog("[AppContext] Subscribing to CampaignChannel:", campaignId)

    const sub = client.consumer().subscriptions.create(
      {
        channel: "CampaignChannel",
        id: campaignId,
        client_id: subscriptionId,
      },
      {
        connected: function () {
          wsDebugLog(
            "[AppContext] Connected to CampaignChannel:",
            campaignId,
            "on",
            currentPath
          )
        },
        disconnected: function () {
          wsDebugLog(
            "[AppContext] Disconnected from CampaignChannel:",
            campaignId
          )
        },
        received: function (data: CampaignCableData) {
          wsDebugLog(
            "[AppContext] CampaignChannel received keys:",
            Object.keys(data || {})
          )
          if (data) {
            dispatchIncomingCampaignData(data)
          }
        },
      }
    )
    setSubscription(sub)
    return () => {
      sub.unsubscribe()
      setSubscription(null)
    }
  }, [userId, campaignId, client, loading, dispatchIncomingCampaignData])

  // UserChannel subscription for campaign list updates and notifications
  useEffect(() => {
    if (!userId) return

    const userSub = client.consumer().subscriptions.create(
      { channel: "UserChannel", id: userId },
      {
        connected: () => {
          wsDebugLog("[UserChannel] Connected for notifications")
        },
        disconnected: () => {
          wsDebugLog("[UserChannel] Disconnected")
        },
        received: (data: unknown) => {
          const typedData = data as
            | { notification?: unknown }
            | CampaignCableData
          if (
            typedData &&
            "notification" in typedData &&
            typedData.notification &&
            isValidNotificationData(typedData.notification)
          ) {
            wsDebugLog("[UserChannel] Notification received")
            const notification = typedData.notification
            notificationCallbacks.current.forEach(callback => {
              try {
                callback(notification)
              } catch (error) {
                console.error("Error in notification callback:", error)
              }
            })
          } else if (data) {
            dispatchIncomingCampaignData(data as CampaignCableData)
          }
        },
      }
    )

    return () => {
      userSub.unsubscribe()
    }
  }, [userId, client, dispatchIncomingCampaignData])

  return {
    subscription,
    campaignData,
    subscribeToEntity,
    subscribeToNotifications,
  }
}
