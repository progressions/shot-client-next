import { ETagCache } from "../etagCache"
import { createUnifiedChannelClient } from "../unifiedChannelClient"

const mockLeave = jest.fn()
const mockJoinReceive = jest.fn()
const mockJoin = jest.fn()
const eventHandlers: Record<string, Array<(payload: unknown) => void>> = {}

const mockChannel = {
  on: jest.fn((event: string, cb: (payload: unknown) => void) => {
    eventHandlers[event] = eventHandlers[event] || []
    eventHandlers[event].push(cb)
  }),
  join: mockJoin,
  leave: mockLeave,
}

const mockSocketChannel = jest.fn(() => mockChannel)
const mockSocketConnect = jest.fn()
const mockSocketDisconnect = jest.fn()

jest.mock("phoenix", () => ({
  Socket: jest.fn().mockImplementation(() => ({
    onOpen: jest.fn(),
    onError: jest.fn(),
    onClose: jest.fn(),
    connect: mockSocketConnect,
    disconnect: mockSocketDisconnect,
    channel: mockSocketChannel,
  })),
}))

describe("Audit Hardening Regressions", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    Object.keys(eventHandlers).forEach(k => delete eventHandlers[k])

    const chain: { receive: jest.Mock } = {
      receive: jest.fn(
        (
          status: string,
          cb: (resp: unknown) => void
        ): { receive: jest.Mock } => {
          if (status === "ok") {
            cb({ status: "ok" })
          }
          return chain
        }
      ),
    }
    mockJoin.mockReturnValue(chain)
  })

  describe("ETagCache user scope isolation & object param keys", () => {
    it("purges cached entries automatically when switching to a different user JWT", () => {
      const cache = new ETagCache()
      cache.ensureScope("jwt-user-a")
      cache.set("/api/v2/characters", '"etag-a"', [{ id: "char-a" }])

      expect(cache.getData("/api/v2/characters")).toEqual([{ id: "char-a" }])

      // Same user scope preserves cache
      cache.ensureScope("jwt-user-a")
      expect(cache.getData("/api/v2/characters")).toEqual([{ id: "char-a" }])

      // Different user scope wipes User A's cached data
      cache.ensureScope("jwt-user-b")
      expect(cache.getEtag("/api/v2/characters")).toBeNull()
      expect(cache.getData("/api/v2/characters")).toBeNull()
    })

    it("distinguishes nested object params instead of colliding on [object Object]", () => {
      const cache = new ETagCache()
      cache.set(
        "/api/v2/characters",
        '"etag-1"',
        { page: 1 },
        { filter: { type: "PC" } }
      )
      cache.set(
        "/api/v2/characters",
        '"etag-2"',
        { page: 2 },
        { filter: { type: "Boss" } }
      )

      expect(
        cache.getEtag("/api/v2/characters", { filter: { type: "PC" } })
      ).toBe('"etag-1"')
      expect(
        cache.getEtag("/api/v2/characters", { filter: { type: "Boss" } })
      ).toBe('"etag-2"')
    })
  })

  describe("PhoenixChannelClient reference-counted topic multiplexing", () => {
    it("shares a single Phoenix channel join across multiple subscribers and only leaves when last disconnects", () => {
      const client = createUnifiedChannelClient(
        "ws://localhost:4002/socket",
        "jwt-123",
        "phoenix"
      )

      const receivedA = jest.fn()
      const receivedB = jest.fn()

      const subA = client.subscribe(
        "CampaignChannel",
        { id: "camp-1" },
        { received: receivedA }
      )
      const subB = client.subscribe(
        "CampaignChannel",
        { id: "camp-1" },
        { received: receivedB }
      )

      // Only one Phoenix channel created and joined for "campaign:camp-1"
      expect(mockSocketChannel).toHaveBeenCalledTimes(1)
      expect(mockJoin).toHaveBeenCalledTimes(1)

      // Broadcast fans out to both subscribers
      eventHandlers["message"]?.forEach(cb => cb({ status: "preview_ready" }))
      expect(receivedA).toHaveBeenCalledWith({ status: "preview_ready" })
      expect(receivedB).toHaveBeenCalledWith({ status: "preview_ready" })

      // Disconnecting subB (e.g. AI image hook) does NOT leave the shared CampaignChannel
      subB.disconnect()
      expect(mockLeave).not.toHaveBeenCalled()

      // subA (e.g. AppContext) continues receiving broadcasts
      receivedA.mockClear()
      receivedB.mockClear()
      eventHandlers["update"]?.forEach(cb => cb({ character: { id: "c1" } }))
      expect(receivedA).toHaveBeenCalledWith({ character: { id: "c1" } })
      expect(receivedB).not.toHaveBeenCalled()

      // Disconnecting the last subscriber leaves the Phoenix channel
      subA.disconnect()
      expect(mockLeave).toHaveBeenCalledTimes(1)
    })
  })
})
