/**
 * ETag Cache for HTTP Conditional Requests
 *
 * Stores ETags and response data to enable 304 Not Modified responses.
 * Uses in-memory cache with timestamp-based LRU eviction to prevent memory bloat.
 *
 * @example
 * ```ts
 * // Store a response with its ETag
 * etagCache.set("/api/v2/characters/123", "abc123", responseData)
 *
 * // Get stored ETag for conditional request
 * const etag = etagCache.getEtag("/api/v2/characters/123")
 *
 * // Get cached data when 304 received
 * const data = etagCache.getData("/api/v2/characters/123")
 * ```
 */

interface CacheEntry<T = unknown> {
  etag: string
  data: T
  timestamp: number
}

class ETagCache {
  private cache: Map<string, CacheEntry> = new Map()
  private maxEntries: number
  private maxAgeMs: number
  private activeScope: string | null = null

  constructor(options: { maxEntries?: number; maxAgeMs?: number } = {}) {
    this.maxEntries = options.maxEntries ?? 500
    this.maxAgeMs = options.maxAgeMs ?? 5 * 60 * 1000 // 5 minutes default
  }

  /**
   * Bind cache entries to an auth scope (e.g. JWT). Switching to a different
   * non-null scope automatically purges cached responses from the prior user.
   */
  ensureScope(scope: string | undefined | null): void {
    const normalized = scope || null
    if (
      this.activeScope !== null &&
      normalized !== null &&
      this.activeScope !== normalized
    ) {
      this.cache.clear()
    }
    if (normalized !== null) {
      this.activeScope = normalized
    }
  }

  private serializeParamValue(value: unknown): string {
    if (value === null || value === undefined) return String(value)
    if (typeof value === "object") {
      try {
        return JSON.stringify(value)
      } catch {
        return String(value)
      }
    }
    return String(value)
  }

  /**
   * Generate a cache key from URL and params
   */
  private getCacheKey(url: string, params?: Record<string, unknown>): string {
    if (!params || Object.keys(params).length === 0) {
      return url
    }
    // Sort params for consistent key generation
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${this.serializeParamValue(params[key])}`)
      .join("&")
    return `${url}?${sortedParams}`
  }

  /**
   * Check if a cache entry has expired
   */
  private isExpired(entry: CacheEntry): boolean {
    return Date.now() - entry.timestamp > this.maxAgeMs
  }

  /**
   * Get a valid (non-expired) cache entry, or null if not found or expired
   */
  private getValidEntry(key: string): CacheEntry | null {
    const entry = this.cache.get(key)

    if (!entry) {
      return null
    }

    if (this.isExpired(entry)) {
      this.cache.delete(key)
      return null
    }

    return entry
  }

  /**
   * Update timestamp on cache entry access (for LRU tracking)
   */
  private touchEntry(entry: CacheEntry): void {
    entry.timestamp = Date.now()
  }

  /**
   * Store an ETag and response data for a URL
   */
  set<T>(
    url: string,
    etag: string,
    data: T,
    params?: Record<string, unknown>
  ): void {
    const key = this.getCacheKey(url, params)

    // Enforce max entries limit: remove entry with oldest timestamp (true LRU)
    if (this.cache.size >= this.maxEntries) {
      let oldestKey: string | undefined
      let oldestTimestamp = Infinity

      for (const [entryKey, entry] of this.cache.entries()) {
        if (entry.timestamp < oldestTimestamp) {
          oldestTimestamp = entry.timestamp
          oldestKey = entryKey
        }
      }

      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey)
      }
    }

    this.cache.set(key, {
      etag,
      data,
      timestamp: Date.now(),
    })
  }

  /**
   * Get the stored ETag for a URL (for If-None-Match header)
   * Also updates timestamp on access for LRU tracking
   */
  getEtag(url: string, params?: Record<string, unknown>): string | null {
    const key = this.getCacheKey(url, params)
    const entry = this.getValidEntry(key)

    if (!entry) {
      return null
    }

    // Update timestamp on access (consistent LRU behavior with getData)
    this.touchEntry(entry)

    return entry.etag
  }

  /**
   * Get cached response data for a URL (when 304 received)
   * Also updates timestamp on access for LRU tracking
   */
  getData<T>(url: string, params?: Record<string, unknown>): T | null {
    const key = this.getCacheKey(url, params)
    const entry = this.getValidEntry(key)

    if (!entry) {
      return null
    }

    // Update timestamp on access (LRU behavior)
    this.touchEntry(entry)

    return entry.data as T
  }

  /**
   * Check if we have a valid cached entry for a URL
   */
  has(url: string, params?: Record<string, unknown>): boolean {
    return this.getEtag(url, params) !== null
  }

  /**
   * Invalidate cache entry for a URL
   */
  invalidate(url: string, params?: Record<string, unknown>): void {
    const key = this.getCacheKey(url, params)
    this.cache.delete(key)
  }

  /**
   * Invalidate all cache entries matching a URL pattern
   * Useful for invalidating all character entries when one is updated
   */
  invalidatePattern(urlPattern: string): void {
    for (const key of this.cache.keys()) {
      if (key.startsWith(urlPattern)) {
        this.cache.delete(key)
      }
    }
  }

  /**
   * Clear all cached entries and reset active user scope
   */
  clear(): void {
    this.cache.clear()
    this.activeScope = null
  }

  /**
   * Get cache statistics for debugging
   */
  getStats(): { size: number; maxEntries: number; maxAgeMs: number } {
    return {
      size: this.cache.size,
      maxEntries: this.maxEntries,
      maxAgeMs: this.maxAgeMs,
    }
  }
}

// Export singleton instance for app-wide use
export const etagCache = new ETagCache()

// Export class for testing or custom instances
export { ETagCache }
