/**
 * useAuthState Hook
 *
 * Internal hook for managing authentication state including JWT tokens,
 * user data fetching, and auth conflict detection.
 *
 * @module contexts/AppContext/hooks/useAuthState
 */

import {
  useReducer,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  useState,
} from "react"
import Cookies from "js-cookie"
import { Client } from "@/lib"
import { etagCache } from "@/lib/client/etagCache"
import { defaultUser, defaultCampaign, type User, type Campaign } from "@/types"
import { UserActions, userReducer, initialUserState } from "@/reducers"
import {
  handleAuthConflictResolution,
  normalizeStoredCampaign,
  getUserStorageKey,
  getCampaignStorageKey,
} from "../utils"

interface UseAuthStateResult {
  jwt: string | null
  client: ReturnType<typeof Client>
  user: User
  state: typeof initialUserState
  dispatch: React.Dispatch<Parameters<typeof userReducer>[1]>
  loading: boolean
  error: string | null
  hasFetched: React.MutableRefObject<boolean>
  refreshUser: () => Promise<void>
}

interface UseAuthStateProps {
  initialUser?: User | null
  setCampaign: (campaign: Campaign | null) => void
}

/**
 * Internal hook for authentication state management.
 *
 * Handles:
 * - JWT discovery from localStorage/cookies
 * - User state via reducer
 * - Initial data fetch with cache validation
 * - Auth conflict detection and resolution
 * - User refresh functionality
 *
 * @param props - Configuration including initial user and campaign setter
 * @returns Auth state and management functions
 */
function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function clearAuthTokens(): void {
  Cookies.remove("jwtToken")
  if (typeof window !== "undefined") {
    localStorage.removeItem("jwtToken")
  }
  etagCache.clear()
}

export function useAuthState({
  initialUser,
  setCampaign,
}: UseAuthStateProps): UseAuthStateResult {
  const [state, dispatch] = useReducer(userReducer, {
    ...initialUserState,
    user: initialUser || defaultUser,
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const jwt =
    (typeof window !== "undefined" ? localStorage.getItem("jwtToken") : null) ||
    Cookies.get("jwtToken") ||
    null

  const client = useMemo(() => Client({ jwt: jwt || undefined }), [jwt])
  const hasFetched = useRef(false)

  // Disconnect any open WebSocket consumer when client instance changes or unmounts
  useEffect(() => {
    return () => {
      client.disconnectConsumer?.()
    }
  }, [client])

  // Initial data fetch with cache validation
  useEffect(() => {
    if (!jwt) {
      setLoading(false)
      return
    }
    if (hasFetched.current) return

    const hasValidUser = state.user.id && state.user.id !== defaultUser.id

    // Use cached campaign for immediate display, but ALWAYS verify with API
    // to avoid stale cache causing WebSocket subscription to wrong campaign
    if (hasValidUser) {
      try {
        const cachedCampaign = localStorage.getItem(
          getCampaignStorageKey(state.user.id)
        )
        if (cachedCampaign) {
          const parsedCampaign = JSON.parse(cachedCampaign)
          const normalizedCampaign = normalizeStoredCampaign(parsedCampaign)
          if (
            normalizedCampaign &&
            normalizedCampaign.id &&
            normalizedCampaign.id !== defaultCampaign.id
          ) {
            // Set cached campaign for immediate display but keep loading=true
            // so WebSocket doesn't subscribe until API confirms the campaign
            setCampaign(normalizedCampaign)
            // Don't return early - always verify with API to handle stale cache
          }
        }
      } catch {
        // If campaign cache is invalid or parsing fails, fall through to fetch
      }
    }

    hasFetched.current = true

    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const userStorageKey = getUserStorageKey(jwt!)
        const cachedUser = localStorage.getItem(userStorageKey)
        if (cachedUser) {
          const parsedUser = safeParseJson<User>(cachedUser)
          if (!parsedUser) {
            localStorage.removeItem(userStorageKey)
          }
          const expectedUserId = Cookies.get("userId")

          // Validate cached user matches expected user
          if (
            parsedUser &&
            parsedUser.id !== defaultUser.id &&
            parsedUser.id === expectedUserId
          ) {
            dispatch({ type: UserActions.USER, payload: parsedUser })
            // Use cached campaign for immediate display
            const campaignKey = getCampaignStorageKey(parsedUser.id)
            const cachedCampaign = localStorage.getItem(campaignKey)
            if (cachedCampaign) {
              const parsedCampaign = safeParseJson<unknown>(cachedCampaign)
              if (!parsedCampaign) {
                localStorage.removeItem(campaignKey)
              } else {
                const normalizedCampaign =
                  normalizeStoredCampaign(parsedCampaign)
                if (
                  normalizedCampaign &&
                  normalizedCampaign.id &&
                  normalizedCampaign.id !== defaultCampaign.id
                ) {
                  setCampaign(normalizedCampaign)
                }
              }
            }
          } else if (
            parsedUser &&
            expectedUserId &&
            parsedUser.id !== expectedUserId
          ) {
            console.warn("🔧 Cache mismatch detected, clearing user cache")
            localStorage.removeItem(userStorageKey)
          }
        }

        // Fetch user and current campaign in parallel to avoid a sequential startup waterfall.
        // Wrap with Promise.resolve().then(...) so rejections are always captured and mocks
        // returning undefined don't throw before Promise.all settles.
        const [userResult, campaignResult] = await Promise.all([
          Promise.resolve()
            .then(() => client.getCurrentUser())
            .then(res => ({ ok: true as const, res }))
            .catch(err => ({ ok: false as const, err })),
          Promise.resolve()
            .then(() => client.getCurrentCampaign())
            .then(res => ({ ok: true as const, res }))
            .catch(err => ({ ok: false as const, err })),
        ])
        if (!userResult.ok) {
          throw userResult.err
        }
        const userResponse = userResult.res
        const { data: userData } = userResponse || {}
        if (!userData) {
          setError("Failed to fetch user data")
          console.error("🔥 REMOVING JWT TOKEN - Failed to fetch user data")
          clearAuthTokens()
          setLoading(false)
          return
        }

        // Check for authentication conflict with cached user
        if (cachedUser) {
          const parsedCachedUser = safeParseJson<User>(cachedUser)
          if (parsedCachedUser && parsedCachedUser.id !== userData.id) {
            console.warn(
              "🔥 Auth conflict detected: localStorage user doesn't match backend user"
            )
            console.warn(
              `  localStorage: ${parsedCachedUser.id} (${parsedCachedUser.email})`
            )
            console.warn(`  backend: ${userData.id} (${userData.email})`)

            handleAuthConflictResolution(jwt, client)
            return
          }
        }

        dispatch({ type: UserActions.USER, payload: userData })
        localStorage.setItem(getUserStorageKey(jwt!), JSON.stringify(userData))

        if (!campaignResult.ok) {
          throw campaignResult.err
        }

        const { data: campaignData } = campaignResult.res || {}
        if (!campaignData) {
          setError("No campaign data available")
          setCampaign(defaultCampaign)
        } else {
          setCampaign(campaignData)
          localStorage.setItem(
            getCampaignStorageKey(userData.id),
            JSON.stringify(campaignData)
          )
        }
      } catch (error) {
        const statusCode = (error as { response?: { status?: number } })
          ?.response?.status

        if (statusCode === 401) {
          console.error("🔥 REMOVING JWT TOKEN - Authentication error:", error)
          clearAuthTokens()
          setError("Authentication expired")
        } else if (statusCode === 404) {
          setCampaign(defaultCampaign)
        } else {
          console.error(
            "⚠️ Error fetching campaign (keeping authentication):",
            error
          )
          setError("Failed to fetch campaign data")
          setCampaign(defaultCampaign)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [jwt, client, state.user.id, setCampaign])

  const refreshUser = useCallback(async () => {
    if (!jwt) {
      console.log("⚠️ No JWT token available for user refresh")
      return
    }

    try {
      console.log("🔄 Refreshing user data for onboarding progress...")
      const userResponse = await client.getCurrentUser()
      const { data: userData } = userResponse || {}

      if (userData) {
        console.log("✅ User data refreshed successfully")
        console.log("📊 Onboarding progress:", userData.onboarding_progress)
        dispatch({ type: UserActions.USER, payload: userData })
        localStorage.setItem(getUserStorageKey(jwt), JSON.stringify(userData))
      } else {
        console.log("⚠️ No user data returned from API")
      }
    } catch (error) {
      console.error("⚠️ Failed to refresh user data:", error)
    }
  }, [jwt, client])

  return {
    jwt,
    client,
    user: state.user,
    state,
    dispatch,
    loading,
    error,
    hasFetched,
    refreshUser,
  }
}
