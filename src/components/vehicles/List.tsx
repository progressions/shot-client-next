"use client"
import { useRef, useEffect, useCallback, useState } from "react"
import { Box } from "@mui/material"
import type { Vehicle, Faction, PaginationMeta } from "@/types"
import { useCampaignStateContext, useClient, useLocalStorage } from "@/contexts"
import { FormActions, useForm } from "@/reducers"
import { Icon, MainHeader } from "@/components/ui"
import { queryParams } from "@/lib"
import { View, Menu } from "@/components/vehicles"

interface ListProps {
  initialFormData: FormStateData
  initialIsMobile: boolean
}

export type FormStateData = {
  vehicles: Vehicle[]
  factions: Faction[]
  archetypes: string[]
  meta: PaginationMeta
  filters: {
    visibility?: string
    [key: string]: unknown
    sort: string
    order: string
    vehicle_type: string
    archetype: string
    faction_id: string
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
  const [viewMode, setViewMode] = useState<"table" | "mobile">(
    initialIsMobile ? "mobile" : "table"
  )
  const { formState, dispatchForm } = useForm<FormStateData>(initialFormData)
  const { filters } = formState.data
  const isInitialRender = useRef(true)

  const fetchVehicles = useCallback(
    async (filters: Record<string, unknown>) => {
      try {
        const response = await client.getVehicles(filters)
        dispatchForm({
          type: FormActions.UPDATE,
          name: "vehicles",
          value: response.data.vehicles,
        })
        dispatchForm({
          type: FormActions.UPDATE,
          name: "types",
          value: response.data.types,
        })
        dispatchForm({
          type: FormActions.UPDATE,
          name: "archetypes",
          value: response.data.archetypes,
        })
        dispatchForm({
          type: FormActions.UPDATE,
          name: "meta",
          value: response.data.meta,
        })
      } catch (error) {
        console.error("Fetch vehicles error:", error)
      }
    },
    [client, dispatchForm]
  )

  // Subscribe to vehicle updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("vehicles", data => {
      if (data === "reload") {
        // Use cache_buster for WebSocket-triggered reloads
        fetchVehicles({ ...filters, cache_buster: "true" })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, fetchVehicles, filters])

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false
      return
    }
    const url = `/vehicles?${queryParams(filters)}`
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", url)
    }
    fetchVehicles(filters)
  }, [filters, fetchVehicles])

  // Listen for vehicle creation events to refresh the list
  useEffect(() => {
    const handleVehicleCreated = () => {
      fetchVehicles(filters)
    }

    window.addEventListener("vehicleCreated", handleVehicleCreated)

    return () => {
      window.removeEventListener("vehicleCreated", handleVehicleCreated)
    }
  }, [fetchVehicles, filters])

  useEffect(() => {
    saveLocally("vehicleViewMode", viewMode)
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
          title="Vehicles"
          icon={<Icon keyword="Vehicles" size="36" />}
        />
      </Box>
      <View
        viewMode={viewMode}
        formState={formState}
        dispatchForm={dispatchForm}
        initialIsMobile={initialIsMobile}
      />
    </>
  )
}
