import { AxiosResponse } from "axios"
import { createBaseClient } from "@/lib/client/baseClient"
import type { LocationConnection, Fight } from "@/types"

interface ClientDependencies {
  jwt?: string
  api: import("@/lib").Api
  apiV2: import("@/lib").ApiV2
  queryParams: typeof import("@/lib").queryParams
}

export interface LocationConnectionsResponse {
  location_connections: LocationConnection[]
}

export function createLocationConnectionClient(deps: ClientDependencies) {
  const { apiV2 } = deps
  const { get, post, patch, delete: delete_ } = createBaseClient(deps)

  /**
   * Get all location connections for a fight
   */
  async function getFightLocationConnections(
    fight: Fight | { id: string } | string
  ): Promise<AxiosResponse<LocationConnectionsResponse>> {
    const fightId = typeof fight === "string" ? fight : fight.id
    return get(apiV2.fightLocationConnections({ id: fightId }))
  }

  /**
   * Create a new location connection for a fight
   * @throws Error if attempting to create a self-connection
   */
  async function createFightLocationConnection(
    fight: Fight | { id: string } | string,
    connection: {
      from_location_id: string
      to_location_id: string
      bidirectional?: boolean
      label?: string
    }
  ): Promise<AxiosResponse<LocationConnection>> {
    // Validate: cannot create a connection from a location to itself
    if (connection.from_location_id === connection.to_location_id) {
      throw new Error("Cannot create a connection from a location to itself")
    }

    const fightId = typeof fight === "string" ? fight : fight.id
    return post(apiV2.fightLocationConnections({ id: fightId }), {
      location_connection: connection,
    })
  }

  /**
   * Update a location connection
   */
  async function updateLocationConnection(
    connection: LocationConnection | { id: string } | string,
    updates: {
      bidirectional?: boolean
      label?: string
    }
  ): Promise<AxiosResponse<LocationConnection>> {
    return patch(apiV2.locationConnections(connection), {
      location_connection: updates,
    })
  }

  /**
   * Delete a location connection
   */
  async function deleteLocationConnection(
    connection: LocationConnection | { id: string } | string
  ): Promise<AxiosResponse<void>> {
    return delete_(apiV2.locationConnections(connection))
  }

  return {
    getFightLocationConnections,
    createFightLocationConnection,
    updateLocationConnection,
    deleteLocationConnection,
  }
}
