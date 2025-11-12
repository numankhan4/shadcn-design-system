"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { 
  FABContextProvider, 
  FABPosition, 
  FABSize, 
  FABVariant, 
  FABShape,
  FABMenuDirection,
  FABItemConfig
} from "./fab-context"

export interface FABRootRef {
  /** Open the menu */
  open: () => void
  /** Close the menu */
  close: () => void
  /** Toggle the menu */
  toggle: () => void
  /** Check if menu is open */
  isOpen: () => boolean
}

export interface FABRootProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Position of the FAB */
  position?: FABPosition
  /** Size variant */
  size?: FABSize
  /** Color variant */
  variant?: FABVariant
  /** Shape of the button */
  shape?: FABShape
  /** Direction for menu items */
  menuDirection?: FABMenuDirection
  /** Disable the FAB */
  disabled?: boolean
  /** Badge count */
  badgeCount?: number | null
  /** Show badge even when count is 0 */
  showBadge?: boolean
  /** Controlled open state */
  open?: boolean
  /** Default open state (uncontrolled) */
  defaultOpen?: boolean
  /** Open state change callback */
  onOpenChange?: (open: boolean) => void
  /** Callback when menu opens */
  onOpen?: () => void
  /** Callback when menu closes */
  onClose?: () => void
  /** Callback before menu opens - return false to cancel */
  onBeforeOpen?: () => boolean | Promise<boolean>
  /** Callback before menu closes - return false to cancel */
  onBeforeClose?: () => boolean | Promise<boolean>
  /** Item click callback */
  onItemClick?: (item: FABItemConfig) => void
  /** Callback when FAB is clicked (main button) */
  onClick?: () => void
  /** Callback when backdrop is clicked */
  onBackdropClick?: () => void
  /** Close on item click */
  closeOnItemClick?: boolean
  /** Close on outside click */
  closeOnOutsideClick?: boolean
  /** Close on escape key */
  closeOnEscape?: boolean
  /** Custom offset from edges (px) */
  offset?: number
  /** z-index */
  zIndex?: number
  /** Show backdrop overlay when open */
  showBackdrop?: boolean
  /** Backdrop opacity (0-1) */
  backdropOpacity?: number
}

export const FABRoot = React.forwardRef<FABRootRef, FABRootProps>(
  (
    {
      position = "bottom-right",
      size = "md",
      variant = "primary",
      shape = "circle",
      menuDirection = "up",
      disabled = false,
      badgeCount = null,
      showBadge = false,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      onOpen,
      onClose,
      onBeforeOpen,
      onBeforeClose,
      onItemClick,
      onClick,
      onBackdropClick,
      closeOnItemClick = true,
      closeOnOutsideClick = true,
      closeOnEscape = true,
      offset = 16,
      zIndex = 50,
      showBackdrop = false,
      backdropOpacity = 0.3,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledOpen !== undefined
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
    const isOpen = isControlled ? controlledOpen : internalOpen
    
    const [items, setItems] = React.useState<FABItemConfig[]>([])
    const containerRef = React.useRef<HTMLDivElement>(null)

    const handleOpenChange = React.useCallback(async (newOpen: boolean, prevOpen: boolean) => {
      // Call lifecycle events with cancellation support
      if (newOpen && !prevOpen) {
        // Opening
        if (onBeforeOpen) {
          const canOpen = await onBeforeOpen()
          if (canOpen === false) return // Cancel opening
        }
      } else if (!newOpen && prevOpen) {
        // Closing
        if (onBeforeClose) {
          const canClose = await onBeforeClose()
          if (canClose === false) return // Cancel closing
        }
      }

      // Update state
      if (!isControlled) {
        setInternalOpen(newOpen)
      }
      
      // Call state change callback
      onOpenChange?.(newOpen)

      // Call specific lifecycle events
      if (newOpen && !prevOpen) {
        onOpen?.()
      } else if (!newOpen && prevOpen) {
        onClose?.()
      }
    }, [isControlled, onOpenChange, onOpen, onClose, onBeforeOpen, onBeforeClose])

    const open = React.useCallback(() => {
      if (!disabled) {
        handleOpenChange(true, isOpen)
      }
    }, [disabled, handleOpenChange, isOpen])

    const close = React.useCallback(() => {
      handleOpenChange(false, isOpen)
    }, [handleOpenChange, isOpen])

    const toggle = React.useCallback(() => {
      if (!disabled) {
        handleOpenChange(!isOpen, isOpen)
        onClick?.()
      }
    }, [disabled, isOpen, handleOpenChange, onClick])

    // Wrapper for context that doesn't expose internal parameters
    const setIsOpen = React.useCallback((newOpen: boolean) => {
      handleOpenChange(newOpen, isOpen)
    }, [handleOpenChange, isOpen])

    const registerItem = React.useCallback((item: FABItemConfig) => {
      setItems(prev => {
        // Avoid duplicates
        if (prev.some(i => i.id === item.id)) {
          return prev
        }
        return [...prev, item]
      })
    }, [])

    const unregisterItem = React.useCallback((id: string) => {
      setItems(prev => prev.filter(i => i.id !== id))
    }, [])

    const handleItemClick = React.useCallback((item: FABItemConfig) => {
      onItemClick?.(item)
      item.onClick?.()
      if (closeOnItemClick) {
        close()
      }
    }, [onItemClick, closeOnItemClick, close])

    // Close on outside click
    React.useEffect(() => {
      if (!isOpen || !closeOnOutsideClick) return

      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          close()
        }
      }

      // Delay to prevent immediate closing on trigger click
      const timeoutId = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside)
      }, 0)

      return () => {
        clearTimeout(timeoutId)
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [isOpen, closeOnOutsideClick, close])

    // Close on escape key
    React.useEffect(() => {
      if (!isOpen || !closeOnEscape) return

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          close()
        }
      }

      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, closeOnEscape, close])

    // Expose methods via ref
    React.useImperativeHandle(ref, () => ({
      open,
      close,
      toggle,
      isOpen: () => isOpen,
    }), [open, close, toggle, isOpen])

    const positionClasses = {
      "bottom-right": `bottom-[${offset}px] right-[${offset}px]`,
      "bottom-left": `bottom-[${offset}px] left-[${offset}px]`,
      "top-right": `top-[${offset}px] right-[${offset}px]`,
      "top-left": `top-[${offset}px] left-[${offset}px]`,
      "bottom-center": `bottom-[${offset}px] left-1/2 -translate-x-1/2`,
      "top-center": `top-[${offset}px] left-1/2 -translate-x-1/2`,
    }

    const containerDirectionClasses = {
      up: "flex-col-reverse",
      down: "flex-col",
      left: "flex-row-reverse",
      right: "flex-row",
    }

    const contextValue = React.useMemo(
      () => ({
        isOpen,
        setIsOpen,
        toggle,
        open,
        close,
        position,
        size,
        variant,
        shape,
        menuDirection,
        disabled,
        badgeCount,
        showBadge,
        items,
        registerItem,
        unregisterItem,
        onOpenChange,
        onItemClick: handleItemClick,
      }),
      [
        isOpen,
        setIsOpen,
        toggle,
        open,
        close,
        position,
        size,
        variant,
        shape,
        menuDirection,
        disabled,
        badgeCount,
        showBadge,
        items,
        registerItem,
        unregisterItem,
        onOpenChange,
        handleItemClick,
      ]
    )

    return (
      <FABContextProvider value={contextValue}>
        {/* Backdrop */}
        {showBackdrop && isOpen && (
          <div
            className={cn(
              "fixed inset-0 bg-black transition-opacity duration-200 will-change-[opacity]",
              isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
            style={{ 
              opacity: isOpen ? backdropOpacity : 0,
              zIndex: zIndex - 1
            }}
            onClick={() => {
              onBackdropClick?.()
              if (closeOnOutsideClick) {
                close()
              }
            }}
            aria-hidden="true"
          />
        )}

        {/* FAB Container */}
        <div
          ref={containerRef}
          className={cn(
            "fixed flex items-center gap-2",
            containerDirectionClasses[menuDirection],
            positionClasses[position],
            className
          )}
          style={{ 
            zIndex,
            bottom: position.includes('bottom') ? `${offset}px` : undefined,
            top: position.includes('top') ? `${offset}px` : undefined,
            left: position.includes('left') ? `${offset}px` : position.includes('center') ? '50%' : undefined,
            right: position.includes('right') ? `${offset}px` : undefined,
            transform: position.includes('center') ? 'translateX(-50%)' : undefined,
          }}
          {...props}
        >
          {children}
        </div>
      </FABContextProvider>
    )
  }
)

FABRoot.displayName = "FABRoot"