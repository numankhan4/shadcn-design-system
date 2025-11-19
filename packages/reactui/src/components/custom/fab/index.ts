// Main components
export { FABRoot } from "./fab-root"
export type { FABRootProps, FABRootRef } from "./fab-root"

export { FABTrigger } from "./fab-trigger"
export type { FABTriggerProps } from "./fab-trigger"

export { FABBadge } from "./fab-badge"
export type { FABBadgeProps } from "./fab-badge"

export { FABMenu } from "./fab-menu"
export type { FABMenuProps } from "./fab-menu"

export { FABItem, MemoizedFABItem } from "./fab-item"
export type { FABItemProps } from "./fab-item"

export { FABLabel } from "./fab-label"
export type { FABLabelProps } from "./fab-label"

// Context and types
export { useFABContext } from "./fab-context"
export type { 
  FABPosition, 
  FABSize, 
  FABVariant, 
  FABShape,
  FABMenuDirection,
  FABItemConfig 
} from "./fab-context"

// Performance utilities
export { loadIcon, preloadIcons, clearIconCache, getIconCacheStats } from "./icon-cache"