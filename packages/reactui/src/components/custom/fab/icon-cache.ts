/**
 * Icon Cache Registry
 * 
 * Provides a centralized caching mechanism for dynamically imported Lucide icons.
 * Prevents redundant imports and improves performance by memoizing icon components.
 * 
 * @module icon-cache
 */

import React from "react"

/**
 * Global cache for icon components
 * Key: Icon name (e.g., "Plus", "Edit", "Heart")
 * Value: Promise resolving to the icon component
 */
const iconCache = new Map<string, Promise<React.ComponentType<any>>>()

/**
 * Cache statistics for monitoring performance
 */
interface CacheStats {
  hits: number
  misses: number
  size: number
}

const stats: CacheStats = {
  hits: 0,
  misses: 0,
  size: 0,
}

/**
 * Load an icon from Lucide React with caching
 * 
 * @param iconName - Name of the icon to load (e.g., "Plus", "Edit")
 * @returns Promise resolving to the icon component
 * 
 * @example
 * ```tsx
 * const PlusIcon = await loadIcon("Plus")
 * <PlusIcon className="w-6 h-6" />
 * ```
 */
export async function loadIcon(
  iconName: string
): Promise<React.ComponentType<any>> {
  // Check cache first
  if (iconCache.has(iconName)) {
    stats.hits++
    return iconCache.get(iconName)!
  }

  // Cache miss - load the icon
  stats.misses++

  const iconPromise = (async () => {
    try {
      const iconModule = await import("lucide-react")
      const IconComponent = (iconModule as any)[iconName]

      if (!IconComponent) {
        console.warn(`Icon "${iconName}" not found in lucide-react`)
        // Return a fallback icon (Plus)
        return (iconModule as any).Plus as React.ComponentType<any>
      }

      return IconComponent as React.ComponentType<any>
    } catch (error) {
      console.error(`Failed to load icon "${iconName}":`, error)
      // Return a fallback
      const iconModule = await import("lucide-react")
      return (iconModule as any).Plus as React.ComponentType<any>
    }
  })()

  // Store in cache
  iconCache.set(iconName, iconPromise)
  stats.size = iconCache.size

  return iconPromise
}

/**
 * Clear the icon cache (useful for testing or memory management)
 */
export function clearIconCache(): void {
  iconCache.clear()
  stats.hits = 0
  stats.misses = 0
  stats.size = 0
}

/**
 * Get cache statistics for monitoring performance
 * 
 * @returns Cache hit/miss statistics
 */
export function getIconCacheStats(): Readonly<CacheStats> {
  return {
    hits: stats.hits,
    misses: stats.misses,
    size: stats.size,
  }
}

/**
 * Preload multiple icons to improve initial render performance
 * 
 * @param iconNames - Array of icon names to preload
 * 
 * @example
 * ```tsx
 * // Preload icons during app initialization
 * preloadIcons(["Plus", "Edit", "Heart", "Share", "Trash"])
 * ```
 */
export async function preloadIcons(iconNames: string[]): Promise<void> {
  await Promise.all(iconNames.map((name) => loadIcon(name)))
}
