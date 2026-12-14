"use client"
import { usePathname } from "next/navigation"
import { useEffect, useCallback, useState, useRef } from "react"
import { Box } from "@mui/material"
import type { Adventure, PaginationMeta } from "@/types"
import { useCampaignStateContext, useClient, useLocalStorage } from "@/contexts"
import { FormActions, useForm } from "@/reducers"
import { Icon, MainHeader } from "@/components/ui"
import { queryParams } from "@/lib"
import { View, Menu } from "@/components/adventures"

interface ListProps {
  initialFormData: FormStateData
  initialIsMobile: boolean
}

export type FormStateData = {
  adventures: Adventure[]
  meta: PaginationMeta
  filters: {
    visibility?: string
    [key: string]: unknown
    sort: string
    order: string
    page: number
    search: string
    show_hidden?: boolean
    at_a_glance?: boolean
  }
}

export default function List({ initialFormData, initialIsMobile }: ListProps) {
  const { client } = useClient()
  const { subscribeToEntity } = useCampaignStateContext()
  const { saveLocally } = useLocalStorage()
  const pathname = usePathname()
  const isFirstRender = useRef(true)
  const [viewMode, setViewMode] = useState<"table" | "mobile">(
    initialIsMobile ? "mobile" : "table"
  )
  const { formState, dispatchForm } = useForm<FormStateData>(initialFormData)
  const { filters } = formState.data

  const fetchAdventures = useCallback(
    async (filters: Record<string, unknown>) => {
      try {
        const response = await client.getAdventures(filters)
        dispatchForm({
          type: FormActions.UPDATE,
          name: "adventures",
          value: response.data.adventures,
        })
        dispatchForm({
          type: FormActions.UPDATE,
          name: "meta",
          value: response.data.meta,
        })
      } catch (error) {
        console.error("Fetch adventures error:", error)
      }
    },
    [client, dispatchForm]
  )

  // Subscribe to adventure updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("adventures", data => {
      if (data === "reload") {
        fetchAdventures({ ...filters, cache_buster: "true" })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, fetchAdventures, filters])

  useEffect(() => {
    // Skip URL update on first render to avoid navigating away from /new
    if (isFirstRender.current) {
      isFirstRender.current = false
      fetchAdventures(filters)
      return
    }
    // Preserve the /new path if we're on it
    const basePath =
      pathname === "/adventures/new" ? "/adventures/new" : "/adventures"
    const url = `${basePath}?${queryParams(filters)}`
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", url)
    }
    fetchAdventures(filters)
  }, [filters, fetchAdventures, pathname])

  useEffect(() => {
    saveLocally("adventureViewMode", viewMode)
  }, [viewMode, saveLocally])

  return (
    <>
      <Menu viewMode={viewMode} setViewMode={setViewMode} />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <MainHeader
          title="Adventures"
          icon={<Icon keyword="Adventures" size="36" />}
        />
      </Box>
      <View
        viewMode={viewMode}
        formState={formState}
        dispatchForm={dispatchForm}
        onDelete={() =>
          fetchAdventures({ ...filters, cache_buster: Date.now().toString() })
        }
      />
    </>
  )
}
