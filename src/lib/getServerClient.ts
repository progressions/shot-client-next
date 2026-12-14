import { cache } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/client"

/**
 * Server-side function to get an authenticated API client.
 * Reads JWT from cookies and wraps the client to handle auth errors.
 *
 * Use this in Server Components and Server Actions to make authenticated API calls.
 * Automatically redirects to login on 401/400 auth errors.
 *
 * Wrapped with React cache() to deduplicate calls within a single request -
 * calling getServerClient() multiple times in the same request will reuse
 * the same client instance.
 *
 * @returns Proxied client that handles auth errors, or null if no JWT token
 *
 * @example
 * ```tsx
 * // In a Server Component
 * export default async function CharacterPage({ params }) {
 *   const client = await getServerClient()
 *   if (!client) redirect("/login")
 *
 *   const { data } = await client.getCharacter(params.id)
 *   return <CharacterView character={data} />
 * }
 * ```
 */
export const getServerClient = cache(async function getServerClient() {
  const cookieStore = await cookies()
  const token = cookieStore.get("jwtToken")?.value

  if (!token) {
    return null
  }

  const client = createClient({ jwt: token })

  // Wrap client methods to handle 401 errors
  const wrappedClient = new Proxy(client, {
    get(target, prop) {
      const original = target[prop as keyof typeof target]

      // Only wrap functions
      if (typeof original !== "function") {
        return original
      }

      // Return wrapped function that handles auth errors
      const fn = original as (...fnArgs: unknown[]) => unknown
      return async (...args: unknown[]) => {
        try {
          return await fn.apply(target, args)
        } catch (error: unknown) {
          const axiosError = error as {
            config?: { url?: string }
            message?: string
            code?: string
            response?: {
              status?: number
              data?: unknown
              config?: { url?: string }
            }
          }
          const requestUrl = axiosError?.config?.url
          const responseStatus = axiosError?.response?.status

          console.log("🔍 Error in server component:", {
            status: responseStatus,
            url: requestUrl,
            message: axiosError?.message,
            code: axiosError?.code,
          })

          // Handle 401 Unauthorized errors
          if (responseStatus === 401) {
            console.log(
              "🔥 401 error detected in server component - redirecting to login"
            )

            // Can't modify cookies in Server Component, just redirect
            // The login page or middleware will handle clearing the invalid token
            redirect("/login?error=unauthorized")
          }

          // Handle 400 errors from API endpoints (invalid/expired JWT)
          // This happens when the JWT exists but is invalid for the current environment
          const isCurrentUserRequest =
            requestUrl?.includes("/api/v2/users/current") ||
            requestUrl?.includes("/api/v2/users/profile")
          const isCampaignRequest = requestUrl?.includes("/api/v2/campaigns")

          if (
            responseStatus === 400 &&
            (isCurrentUserRequest || isCampaignRequest)
          ) {
            console.log(
              "🔥 400 error from API - invalid JWT, redirecting to login"
            )

            redirect("/login?error=invalid_token")
          }

          // Handle 400 error from sign_in endpoint (happens after 401)
          if (
            responseStatus === 400 &&
            axiosError?.response?.config?.url?.includes("/users/sign_in.json")
          ) {
            console.log(
              "🔥 400 error from sign_in endpoint - auth failure, redirecting to login"
            )

            redirect("/login?error=auth_failed")
          }

          // Re-throw other errors
          throw error
        }
      }
    },
  })

  return wrappedClient
})
