"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"
import { PopoverContent } from "../../ui/popover"

export interface FABMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @deprecated Animation is now handled by Popover - this prop has no effect */
  animation?: "scale" | "slide" | "fade" | "spring" | "bounce"
  /** @deprecated Animation is now handled by Popover - this prop has no effect */
  duration?: number
  /** @deprecated Animation is now handled by Popover - this prop has no effect */
  staggerDelay?: number
  /** @deprecated Animation is now handled by Popover - this prop has no effect */
  timingFunction?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | string
  /** Gap between menu items */
  gap?: number | string
  /** Menu container padding */
  padding?: number | string
  /** Enable auto-focus on first item */
  autoFocus?: boolean
  /** Callback when menu opens */
  onOpen?: () => void
  /** Callback when menu closes */
  onClose?: () => void
  /** Callback when item is focused */
  onItemFocus?: (index: number) => void
  /** Callback when item is activated */
  onItemActivate?: (index: number) => void
  /** Loop keyboard navigation */
  loop?: boolean
  /** Popover side - auto-adjusts based on space */
  side?: "top" | "right" | "bottom" | "left"
  /** Popover align */
  align?: "start" | "center" | "end"
  /** Offset along the alignment axis */
  alignOffset?: number
  /** Collision padding */
  collisionPadding?: number
  /** Side offset */
  sideOffset?: number
  /** Prevent collisions with boundary edges */
  avoidCollisions?: boolean
  /** Boundary element(s) for collision detection */
  collisionBoundary?: Element | Element[]
  /** Stick to edges when near boundary */
  sticky?: "partial" | "always"
  /** Hide when trigger becomes fully occluded */
  hideWhenDetached?: boolean
  /** Children elements */
  children?: React.ReactNode
}

export const FABMenu = React.forwardRef<HTMLDivElement, FABMenuProps>(
  (
    {
      animation = "scale",
      duration = 300,
      staggerDelay = 50,
      gap = "0.5rem",
      padding,
      autoFocus = true,
      onOpen,
      onClose,
      onItemFocus,
      onItemActivate,
      timingFunction = "ease-out",
      loop = true,
      side,
      align = "center",
      alignOffset,
      collisionPadding = 16,
      sideOffset = 8,
      avoidCollisions = true,
      collisionBoundary,
      sticky = "partial",
      hideWhenDetached = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isOpen, menuDirection, items } = useFABContext()
    const [focusedIndex, setFocusedIndex] = React.useState<number>(0)
    const itemRefs = React.useRef<Map<number, HTMLElement>>(new Map())

    // Auto-determine side based on menuDirection if not provided
    const popoverSide = side || (menuDirection === "up" ? "top" : menuDirection === "down" ? "bottom" : menuDirection === "left" ? "left" : "right")

    // Call onOpen/onClose callbacks
    React.useEffect(() => {
      if (isOpen) {
        onOpen?.()
      } else {
        onClose?.()
      }
    }, [isOpen, onOpen, onClose])

    // Focus management - focus first item when menu opens
    React.useEffect(() => {
      if (isOpen && items.length > 0 && autoFocus) {
        setFocusedIndex(0)
        // Focus first item with a slight delay for animation
        setTimeout(() => {
          const firstItem = itemRefs.current.get(0)
          firstItem?.focus()
          onItemFocus?.(0)
        }, 100)
      }
    }, [isOpen, items.length, autoFocus, onItemFocus])

    // Keyboard navigation
    React.useEffect(() => {
      if (!isOpen) return

      const handleKeyDown = (e: KeyboardEvent) => {
        const isVertical = menuDirection === "up" || menuDirection === "down"
        const isHorizontal = menuDirection === "left" || menuDirection === "right"
        const itemCount = items.length

        const getNextIndex = (currentIndex: number, direction: 1 | -1): number => {
          const nextIndex = currentIndex + direction
          if (loop) {
            return (nextIndex + itemCount) % itemCount
          }
          return Math.max(0, Math.min(itemCount - 1, nextIndex))
        }

        switch (e.key) {
          case "ArrowDown":
            if (isVertical) {
              e.preventDefault()
              const nextIndex = menuDirection === "up" 
                ? getNextIndex(focusedIndex, -1)
                : getNextIndex(focusedIndex, 1)
              setFocusedIndex(nextIndex)
              itemRefs.current.get(nextIndex)?.focus()
              onItemFocus?.(nextIndex)
            }
            break

          case "ArrowUp":
            if (isVertical) {
              e.preventDefault()
              const prevIndex = menuDirection === "up"
                ? getNextIndex(focusedIndex, 1)
                : getNextIndex(focusedIndex, -1)
              setFocusedIndex(prevIndex)
              itemRefs.current.get(prevIndex)?.focus()
              onItemFocus?.(prevIndex)
            }
            break

          case "ArrowRight":
            if (isHorizontal) {
              e.preventDefault()
              const nextIndex = menuDirection === "left"
                ? getNextIndex(focusedIndex, -1)
                : getNextIndex(focusedIndex, 1)
              setFocusedIndex(nextIndex)
              itemRefs.current.get(nextIndex)?.focus()
              onItemFocus?.(nextIndex)
            }
            break

          case "ArrowLeft":
            if (isHorizontal) {
              e.preventDefault()
              const prevIndex = menuDirection === "left"
                ? getNextIndex(focusedIndex, 1)
                : getNextIndex(focusedIndex, -1)
              setFocusedIndex(prevIndex)
              itemRefs.current.get(prevIndex)?.focus()
              onItemFocus?.(prevIndex)
            }
            break

          case "Home":
            e.preventDefault()
            setFocusedIndex(0)
            itemRefs.current.get(0)?.focus()
            onItemFocus?.(0)
            break

          case "End":
            e.preventDefault()
            const lastIndex = itemCount - 1
            setFocusedIndex(lastIndex)
            itemRefs.current.get(lastIndex)?.focus()
            onItemFocus?.(lastIndex)
            break

          case "Enter":
          case " ":
            e.preventDefault()
            onItemActivate?.(focusedIndex)
            break
        }
      }

      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }, [isOpen, focusedIndex, items.length, menuDirection, loop, onItemFocus, onItemActivate])

    // Compute dynamic styles
    const menuStyle: React.CSSProperties = {
      gap: gap ?? undefined,
      padding: padding ?? undefined,
    }

    // Map children and add refs for keyboard navigation (no custom animations)
    const childrenWithDelay = React.Children.map(children, (child, index) => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child as React.ReactElement<any>, {
          "data-menu-index": index,
          "data-menu-item": true,
          ref: (el: HTMLElement) => {
            if (el) {
              itemRefs.current.set(index, el)
            } else {
              itemRefs.current.delete(index)
            }
          },
        })
      }
      return child
    })

    return (
      <PopoverContent
        ref={ref}
        side={popoverSide}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        avoidCollisions={avoidCollisions}
        collisionBoundary={collisionBoundary}
        sticky={sticky}
        hideWhenDetached={hideWhenDetached}
        id="fab-menu"
        role="menu"
        aria-label="Floating action menu"
        aria-orientation={menuDirection === "up" || menuDirection === "down" ? "vertical" : "horizontal"}
        className={cn(
          // Use Popover's default animations
          "flex items-center border-0 bg-transparent shadow-none p-0 w-auto",
          menuDirection === "up" || menuDirection === "down" ? "flex-col" : "flex-row",
          className
        )}
        style={menuStyle}
        {...props}
      >
        {childrenWithDelay}
      </PopoverContent>
    )
  }
)

FABMenu.displayName = "FABMenu"