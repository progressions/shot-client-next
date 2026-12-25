export interface OnboardingMilestone {
  key: string
  title: string
  description: string
  targetPages: string[]
  targetElement: string
  timestampField: keyof OnboardingProgress
  timestamp_field?: keyof OnboardingProgress
  suggestedName?: string
}

export interface OnboardingProgress {
  id: string
  first_campaign_created_at?: string
  first_campaign_activated_at?: string
  first_character_created_at?: string
  first_fight_created_at?: string
  first_faction_created_at?: string
  first_party_created_at?: string
  first_site_created_at?: string
  congratulations_dismissed_at?: string
  all_milestones_complete: boolean
  onboarding_complete: boolean
  ready_for_congratulations: boolean
  next_milestone?: OnboardingMilestone
}

export const ONBOARDING_MILESTONES: OnboardingMilestone[] = [
  {
    key: "campaign",
    title: "🎯 Ready to start your first Campaign?",
    description: "Campaigns organize your RPG sessions and Characters.",
    targetPages: ["/campaigns"],
    targetElement: "speed-dial-create",
    timestampField: "first_campaign_created_at",
  },
  {
    key: "activate-campaign",
    title: "✨ Activate your Campaign!",
    description:
      "Set your Campaign as active to start building Characters and adventures.",
    targetPages: ["/campaigns"],
    targetElement: "campaign-activate-button",
    timestampField: "first_campaign_activated_at",
  },
  {
    key: "character",
    title: "👤 Create your first Character!",
    description: "Characters are the heroes and villains of your story.",
    targetPages: ["/characters", "/campaigns/[id]/characters"],
    targetElement: "speed-dial-create",
    timestampField: "first_character_created_at",
  },
  {
    key: "faction",
    title: '🏴 Create "The Dragons" Faction!',
    description:
      "Factions group Characters by allegiance. Start with the heroes.",
    targetPages: ["/factions"],
    targetElement: "speed-dial-create",
    timestampField: "first_faction_created_at",
    suggestedName: "The Dragons",
  },
  {
    key: "party",
    title: "👥 Organize a Party!",
    description: "Parties group Characters for adventures and missions.",
    targetPages: ["/parties"],
    targetElement: "speed-dial-create",
    timestampField: "first_party_created_at",
  },
  {
    key: "site",
    title: "🏛️ Create your first Site!",
    description: "Sites are the places where your adventures unfold.",
    targetPages: ["/sites"],
    targetElement: "speed-dial-create",
    timestampField: "first_site_created_at",
  },
  {
    key: "fight",
    title: "⚔️ Start your first Fight!",
    description: "Fights manage combat initiative and Character actions.",
    targetPages: ["/fights"],
    targetElement: "speed-dial-create",
    timestampField: "first_fight_created_at",
  },
]

/**
 * Check if the current page is relevant for the given milestone
 */
export function isRelevantPage(
  milestone: OnboardingMilestone,
  currentPath: string
): boolean {
  return milestone.targetPages.some(
    page =>
      page === currentPath ||
      currentPath.match(new RegExp(page.replace(/\[.*?\]/g, "[^/]+")))
  )
}

/**
 * Get completed milestones count
 */
export function getCompletedCount(progress: OnboardingProgress): number {
  return ONBOARDING_MILESTONES.filter(
    milestone => progress[milestone.timestampField]
  ).length
}

/**
 * Get completion percentage
 */
export function getCompletionPercentage(progress: OnboardingProgress): number {
  return Math.round(
    (getCompletedCount(progress) / ONBOARDING_MILESTONES.length) * 100
  )
}
