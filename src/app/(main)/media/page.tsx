import { redirect } from "next/navigation"
import { List } from "@/components/media-library"
import { requireCampaign, getCurrentUser, getServerClient } from "@/lib/server"
import type {
  MediaImage,
  MediaLibraryFilters,
  MediaLibrarySortField,
  MediaLibraryStats,
  SortOrder,
} from "@/types"

export const metadata = {
  title: "Media Library - Chi War",
}

// Valid filter values for validation
const VALID_STATUSES = ["all", "orphan", "attached"] as const
const VALID_SOURCES = [
  "all",
  "upload",
  "ai_generated",
  "notion_import",
] as const
const VALID_ENTITY_TYPES = [
  "",
  "Character",
  "Vehicle",
  "Weapon",
  "Schtick",
  "Site",
  "Faction",
  "Party",
  "Fight",
  "User",
] as const
const VALID_SORT_FIELDS = [
  "inserted_at",
  "updated_at",
  "filename",
  "byte_size",
  "entity_type",
] as const
const VALID_ORDERS = ["asc", "desc"] as const

export default async function MediaLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string
    status?: string
    source?: string
    entity_type?: string
    sort?: string
    order?: string
  }>
}) {
  // Server-side campaign check - will redirect if no campaign
  await requireCampaign()

  // Server-side authorization - only gamemasters and admins can access
  const currentUser = await getCurrentUser()
  if (!currentUser?.gamemaster && !currentUser?.admin) {
    redirect("/")
  }

  // Parse and validate search params
  const params = await searchParams

  // Validate page parameter
  const pageParam = params.page
  const page = pageParam ? Number.parseInt(pageParam, 10) : 1
  const validPage = isNaN(page) || page <= 0 ? 1 : page

  // Validate status parameter
  const status =
    params.status &&
    VALID_STATUSES.includes(params.status as (typeof VALID_STATUSES)[number])
      ? (params.status as "all" | "orphan" | "attached")
      : undefined

  // Validate source parameter
  const source =
    params.source &&
    VALID_SOURCES.includes(params.source as (typeof VALID_SOURCES)[number])
      ? (params.source as "all" | "upload" | "ai_generated" | "notion_import")
      : undefined

  // Validate entity_type parameter
  const entity_type =
    params.entity_type &&
    VALID_ENTITY_TYPES.includes(
      params.entity_type as (typeof VALID_ENTITY_TYPES)[number]
    )
      ? params.entity_type
      : undefined

  // Validate sort parameter
  const sort =
    params.sort &&
    VALID_SORT_FIELDS.includes(
      params.sort as (typeof VALID_SORT_FIELDS)[number]
    )
      ? (params.sort as MediaLibrarySortField)
      : undefined

  // Validate order parameter
  const order =
    params.order &&
    VALID_ORDERS.includes(params.order as (typeof VALID_ORDERS)[number])
      ? (params.order as SortOrder)
      : undefined

  // Build initial filters from URL params
  const initialFilters: MediaLibraryFilters = {
    page: validPage,
    per_page: 24,
    ...(status && status !== "all" && { status }),
    ...(source && source !== "all" && { source }),
    ...(entity_type && { entity_type }),
    ...(sort && { sort }),
    ...(order && { order }),
  }

  // Fetch data server-side (like characters page)
  const client = await getServerClient()
  if (!client) {
    redirect("/login")
  }

  // Fetch with error handling - fall back to empty data if request fails
  let images: MediaImage[] = []
  let meta = { total_pages: 1, current_page: 1, total_count: 0 }
  let stats: MediaLibraryStats = {
    total: 0,
    orphan: 0,
    attached: 0,
    uploaded: 0,
    ai_generated: 0,
    notion_imported: 0,
    total_size_bytes: 0,
  }

  try {
    const response = await client.getMediaLibrary(initialFilters)
    if (response?.data) {
      images = response.data.images || []
      meta = response.data.meta
        ? {
            total_pages: response.data.meta.total_pages,
            current_page:
              response.data.meta.current_page ?? response.data.meta.page ?? 1,
            total_count: response.data.meta.total_count,
          }
        : meta
      stats = response.data.stats || stats
    }
  } catch (error) {
    // If the media library request fails, fall back to empty initial data
    // The List component will handle showing an error or empty state
    console.error("Failed to fetch media library:", error)
  }

  return (
    <List
      initialFilters={initialFilters}
      initialData={{
        images,
        meta,
        stats: {
          total: stats?.total ?? 0,
          orphan: stats?.orphan ?? 0,
          attached: stats?.attached ?? 0,
          uploaded: stats?.uploaded ?? 0,
          ai_generated: stats?.ai_generated ?? 0,
          notion_imported: stats?.notion_imported ?? 0,
          total_size_bytes: stats?.total_size_bytes ?? 0,
        },
      }}
    />
  )
}
