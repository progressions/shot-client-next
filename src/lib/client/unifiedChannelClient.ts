/**
 * Unified Channel Client
 *
 * Provides a consistent API for WebSocket channels that works with both:
 * - Rails ActionCable (shot-server)
 * - Phoenix Channels (shot-elixir)
 *
 * This allows the frontend to support both backends without code changes.
 */

import { createConsumer, Consumer } from "@rails/actioncable"
import { Socket, Channel } from "phoenix"

export type ChannelCallback = (data: unknown) => void

export interface UnifiedChannel {
  disconnect: () => void
}

export interface ChannelOptions {
  connected?: () => void
  disconnected?: () => void
  received: ChannelCallback
}

export interface UnifiedChannelClient {
  subscribe: (
    channelName: string,
    params: Record<string, unknown>,
    options: ChannelOptions
  ) => UnifiedChannel
  disconnect: () => void
}

/**
 * ActionCable implementation (for Rails backend)
 */
class ActionCableClient implements UnifiedChannelClient {
  private consumer: Consumer

  constructor(websocketUrl: string) {
    this.consumer = createConsumer(websocketUrl)
  }

  subscribe(
    channelName: string,
    params: Record<string, unknown>,
    options: ChannelOptions
  ): UnifiedChannel {
    const subscription = this.consumer.subscriptions.create(
      { channel: channelName, ...params },
      {
        connected: options.connected || (() => {}),
        disconnected: options.disconnected || (() => {}),
        received: options.received,
      }
    )

    return {
      disconnect: () => subscription.unsubscribe(),
    }
  }

  disconnect(): void {
    this.consumer.disconnect()
  }
}

interface TopicEntry {
  channel: Channel
  joined: boolean
  subscribers: Set<ChannelOptions>
}

/**
 * Phoenix Channels implementation (for Elixir backend)
 */
class PhoenixChannelClient implements UnifiedChannelClient {
  private socket: Socket
  private topics: Map<string, TopicEntry> = new Map()

  private token: string

  constructor(websocketUrl: string, token: string) {
    // Store token as instance variable to ensure it's available in params callback
    this.token = token

    console.log(
      `[PhoenixChannelClient] Creating Socket connection to ${websocketUrl}`
    )

    this.socket = new Socket(websocketUrl, {
      params: () => ({ token: this.token }),
    })

    this.socket.onOpen(() => {
      console.log(`[PhoenixChannelClient] Socket connection opened`)
    })

    this.socket.onError((error: unknown) => {
      console.error(`[PhoenixChannelClient] Socket error:`, error)
    })

    this.socket.onClose(() => {
      console.log(`[PhoenixChannelClient] Socket connection closed`)
    })

    this.socket.connect()
    console.log(`[PhoenixChannelClient] Socket connect() called`)
  }

  subscribe(
    channelName: string,
    params: Record<string, unknown>,
    options: ChannelOptions
  ): UnifiedChannel {
    // Convert Rails channel name to Phoenix topic format
    // "CampaignChannel" with {id: "123"} -> "campaign:123"
    const topic = this.convertToPhoenixTopic(channelName, params)

    let entry = this.topics.get(topic)

    if (entry) {
      entry.subscribers.add(options)
      if (entry.joined && options.connected) {
        queueMicrotask(() => {
          if (entry?.subscribers.has(options)) {
            options.connected?.()
          }
        })
      }
    } else {
      const channel = this.socket.channel(topic, params)
      const subscribers = new Set<ChannelOptions>([options])
      const newEntry: TopicEntry = {
        channel,
        joined: false,
        subscribers,
      }
      entry = newEntry
      this.topics.set(topic, newEntry)

      const notifyReceived = (payload: unknown) => {
        newEntry.subscribers.forEach(sub => {
          try {
            sub.received(payload)
          } catch (error) {
            console.error(
              `[PhoenixChannelClient] Subscriber callback error on ${topic}:`,
              error
            )
          }
        })
      }

      const forwardEvents = [
        "message",
        "update",
        "broadcast",
        "change",
        "reload",
        "character_update",
        "fight_update",
        "location_created",
        "location_updated",
        "location_deleted",
        "shot_location_changed",
      ]

      forwardEvents.forEach(eventName => {
        channel.on(eventName, (payload: unknown) => {
          notifyReceived(payload)
        })
      })

      // Handle Phoenix lifecycle events
      channel.on("phx_error", (error: unknown) => {
        console.error(`[Phoenix] Error on channel ${topic}:`, error)
      })

      channel.on("phx_close", () => {
        newEntry.joined = false
        newEntry.subscribers.forEach(sub => sub.disconnected?.())
      })

      channel
        .join()
        .receive("ok", (response: unknown) => {
          newEntry.joined = true
          console.log(
            `[PhoenixChannelClient] Successfully joined channel ${topic}`,
            response
          )
          newEntry.subscribers.forEach(sub => sub.connected?.())
        })
        .receive("error", (error: unknown) => {
          console.error(
            `[PhoenixChannelClient] Failed to join channel ${topic}:`,
            error
          )
        })
    }

    const activeEntry = entry
    let disconnected = false

    return {
      disconnect: () => {
        if (disconnected) return
        disconnected = true
        activeEntry.subscribers.delete(options)
        if (
          activeEntry.subscribers.size === 0 &&
          this.topics.get(topic) === activeEntry
        ) {
          activeEntry.channel.leave()
          this.topics.delete(topic)
        }
      },
    }
  }

  disconnect(): void {
    this.topics.forEach(entry => entry.channel.leave())
    this.topics.clear()
    this.socket.disconnect()
  }

  private convertToPhoenixTopic(
    channelName: string,
    params: Record<string, unknown>
  ): string {
    // Convert "CampaignChannel" -> "campaign"
    const baseName = channelName.replace("Channel", "").toLowerCase()

    // If there's an id param, use Phoenix's "resource:id" format
    if (params.id) {
      return `${baseName}:${params.id}`
    }

    return baseName
  }
}

/**
 * Factory function that creates the appropriate client based on backend type
 */
export function createUnifiedChannelClient(
  websocketUrl: string,
  token: string,
  backendType: "rails" | "phoenix" = "rails"
): UnifiedChannelClient {
  if (backendType === "phoenix") {
    return new PhoenixChannelClient(websocketUrl, token)
  }

  // Default to ActionCable for backwards compatibility
  return new ActionCableClient(websocketUrl)
}

/**
 * Detect backend type from environment or URL
 */
export function detectBackendType(): "rails" | "phoenix" {
  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || ""
  const websocketUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || ""

  // Check if using Elixir backend (port 4002) or Phoenix-specific env var
  if (
    serverUrl.includes(":4002") ||
    websocketUrl.includes(":4002") ||
    process.env.NEXT_PUBLIC_BACKEND_TYPE === "phoenix"
  ) {
    return "phoenix"
  }

  return "rails"
}
