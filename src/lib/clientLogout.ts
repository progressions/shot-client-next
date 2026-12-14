"use client"

import Cookies from "js-cookie"
import { logoutAction } from "@/lib/actions"
import { etagCache } from "@/lib/client/etagCache"

export async function handleLogout(): Promise<void> {
  // Clear in-memory ETag cache so a subsequent login never sees stale 304 data
  etagCache.clear()

  // Clear all user caches - be aggressive to prevent pollution
  if (typeof window !== "undefined") {
    localStorage.removeItem("jwtToken")
    Object.keys(localStorage)
      .filter(
        key =>
          key.startsWith("currentUser-") ||
          key.startsWith("currentCampaign-") ||
          key.includes("jwt") ||
          key.includes("token")
      )
      .forEach(key => localStorage.removeItem(key))
  }

  // Clear client-side cookies as well (redundant with server action but ensures cleanup)
  Cookies.remove("jwtToken")
  Cookies.remove("userId")

  // Call the server action to handle server-side logout and redirect
  await logoutAction()
}
