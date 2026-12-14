/**
 * useCampaignState Hook
 *
 * Internal hook for managing campaign selection and persistence.
 *
 * @module contexts/AppContext/hooks/useCampaignState
 */

import { useCallback, useEffect, useRef } from "react"
import Cookies from "js-cookie"
import type { Client } from "@/lib"
import { etagCache } from "@/lib/client/etagCache"
import type { Campaign } from "@/types"
import { getCampaignStorageKey } from "../utils"

interface UseCampaignStateResult {
  setCurrentCampaign: (camp: Campaign | null) => Promise<Campaign | null>
  updateCampaign: (updates: Partial<Campaign>) => void
}

interface UseCampaignStateProps {
  userId: string
  client: Client
  campaign?: Campaign | null
  setCampaign: React.Dispatch<React.SetStateAction<Campaign | null>>
  setError: (error: string | null) => void
}

/**
 * Internal hook for campaign state management.
 *
 * Handles:
 * - Setting current campaign via API
 * - LocalStorage persistence
 * - Local campaign updates
 *
 * @param props - Configuration including userId, client, and state setters
 * @returns Campaign management functions
 */
export function useCampaignState({
  userId,
  client,
  campaign,
  setCampaign,
  setError,
}: UseCampaignStateProps): UseCampaignStateResult {
  const campaignRef = useRef<Campaign | null>(campaign ?? null)
  useEffect(() => {
    campaignRef.current = campaign ?? null
  }, [campaign])

  const setCurrentCampaign = useCallback(
    async (camp: Campaign | null): Promise<Campaign | null> => {
      try {
        const response = await client.setCurrentCampaign(camp)
        const { data } = response || {}

        // Handle clearing current campaign (data will be null)
        if (camp === null) {
          setCampaign(null)
          localStorage.removeItem(getCampaignStorageKey(userId))
          return null
        }

        if (!data) {
          setError("Failed to set current campaign")
          return null
        }
        setCampaign(data)
        localStorage.setItem(
          getCampaignStorageKey(userId),
          JSON.stringify(data)
        )
        return data
      } catch (error) {
        // Only clear JWT token if it's an authentication error
        if (
          (error as { response?: { status?: number } })?.response?.status ===
          401
        ) {
          console.error(
            "🔥 REMOVING JWT TOKEN - Authentication error during campaign set"
          )
          Cookies.remove("jwtToken")
          if (typeof window !== "undefined") {
            localStorage.removeItem("jwtToken")
          }
          etagCache.clear()
        }
        setError("Failed to set current campaign: " + (error as Error).message)
        return null
      }
    },
    [client, userId, setCampaign, setError]
  )

  // Update campaign state in the global context after successful API save.
  // Used to sync global UI state with form state changes.
  // Also persists to localStorage for consistency across navigation.
  const updateCampaign = useCallback(
    (updates: Partial<Campaign>) => {
      const current = campaignRef.current
      if (current) {
        const updated = { ...current, ...updates }
        campaignRef.current = updated
        setCampaign(updated)
        if (userId && typeof window !== "undefined") {
          localStorage.setItem(
            getCampaignStorageKey(userId),
            JSON.stringify(updated)
          )
        }
        return
      }
      setCampaign(prev => (prev ? { ...prev, ...updates } : prev))
    },
    [userId, setCampaign]
  )

  return {
    setCurrentCampaign,
    updateCampaign,
  }
}
