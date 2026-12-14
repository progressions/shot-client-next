declare module "phoenix" {
  export class Push {
    receive(status: string, callback: (response?: unknown) => void): this
  }

  export class Channel {
    constructor(
      topic: string,
      params?: Record<string, unknown>,
      socket?: Socket
    )
    join(timeout?: number): Push
    leave(timeout?: number): Push
    on(event: string, callback: (response?: unknown) => void): number
    off(event: string, ref?: number): void
    push(event: string, payload: object, timeout?: number): Push
  }

  export class Socket {
    constructor(
      endPoint: string,
      opts?: {
        params?: Record<string, unknown> | (() => Record<string, unknown>)
        timeout?: number
        heartbeatIntervalMs?: number
      }
    )
    connect(): void
    disconnect(callback?: () => void, code?: number, reason?: string): void
    onOpen(callback: () => void): string
    onClose(callback: (event: unknown) => void): string
    onError(callback: (error: unknown) => void): string
    channel(topic: string, chanParams?: Record<string, unknown>): Channel
    isConnected(): boolean
  }
}
