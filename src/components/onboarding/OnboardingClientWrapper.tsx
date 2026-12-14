"use client"

import React from "react"
import { usePathname } from "next/navigation"
import { useApp } from "@/contexts"
import { OnboardingModule } from "./OnboardingModule"

export const OnboardingClientWrapper: React.FC = () => {
  const { user, loading } = useApp()
  const pathname = usePathname()

  // Hide onboarding module on Player View - keep that view focused on gameplay
  // Use [^/]+ to match both numeric IDs and UUIDs
  const isPlayerView = pathname
    ? /^\/encounters\/[^/]+\/play\/[^/]+$/.test(pathname)
    : false

  // Only show onboarding for gamemasters - players don't need to set up campaigns
  if (
    loading ||
    !user ||
    !user.gamemaster ||
    !user.onboarding_progress ||
    isPlayerView
  ) {
    return null
  }

  return <OnboardingModule user={user} />
}
