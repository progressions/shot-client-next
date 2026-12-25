/**
 * WebSocket Client - Phoenix Channels consumer adapter
 */

import {
  createUnifiedChannelClient,
  UnifiedChannelClient,
} from "./unifiedChannelClient"

interface ClientDependencies {
  jwt?: string
  api?: import("@/lib").Api
}

export interface ChannelSubscription {
  disconnect: () => void
  unsubscribe: () => void
}

/**
 * Adapter providing a subscriptions.create() interface backed by Phoenix Channels
 */
export class ConsumerAdapter {
  private unifiedClient: UnifiedChannelClient
  subscriptions: {
    create: (
      params: Record<string, unknown> & { channel: string },
      callbacks: {
        connected?: () => void
        disconnected?: () => void
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        received: (data: any) => void
      }
    ) => ChannelSubscription
  }

  constructor(unifiedClient: UnifiedChannelClient) {
    this.unifiedClient = unifiedClient
    this.subscriptions = {
      create: (
        params: Record<string, unknown> & { channel: string },
        callbacks: {
          connected?: () => void
          disconnected?: () => void
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          received: (data: any) => void
        }
      ) => {
        const { channel, ...rest } = params
        const subscription = this.unifiedClient.subscribe(
          channel,
          rest,
          callbacks
        )
        return {
          disconnect: () => subscription.disconnect(),
          unsubscribe: () => subscription.disconnect(),
        }
      },
    }
  }

  disconnect() {
    this.unifiedClient.disconnect()
  }
}

/**
 * Creates a Phoenix Channels consumer
 */
export function consumer({ jwt }: ClientDependencies): ConsumerAdapter {
  // Don't create consumer without a JWT or during SSR - prevents server socket leaks
  if (!jwt || typeof window === "undefined") {
    return {
      subscriptions: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        create: (_params?: any, _callbacks?: any) => ({
          disconnect: () => {},
          unsubscribe: () => {},
        }),
      },
      disconnect: () => {},
    } as unknown as ConsumerAdapter
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSOCKET_URL ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    ""
  const normalizedBaseUrl = baseUrl
    .trim()
    .replace(/^http(s?):\/\//, "ws$1://")
    .replace(/\/socket\/?$/, "")
  const websocketBaseUrl =
    normalizedBaseUrl && !/^wss?:\/\//.test(normalizedBaseUrl)
      ? `ws://${normalizedBaseUrl}`
      : normalizedBaseUrl
  const phoenixUrl = websocketBaseUrl
    ? `${websocketBaseUrl}/socket`
    : "ws://localhost:4002/socket"

  const unifiedClient = createUnifiedChannelClient(phoenixUrl, jwt)
  return new ConsumerAdapter(unifiedClient)
}
