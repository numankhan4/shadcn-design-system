"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"

export interface FABMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Animation type */
  animation?: "scale" | "slide" | "fade" | "spring" | "bounce"
  /** Animation duration in ms */
  duration?: number
  /** Stagger delay between items (ms) */
  staggerDelay?: number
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
  /** Custom transition timing function */
  timingFunction?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear" | string
  /** Enable click outside to close */
  closeOnClickOutside?: boolean
  /** Enable escape key to close */
  closeOnEscape?: boolean
  /** Loop keyboard navigation */
  loop?: boolean
  /** Children elements */
  children?: React.ReactNode
}

export const FABMenu = React.forwardRef<HTMLDivElement, FABMenuProps>(
  (
    {
      animation = "scale",
      duration = 300,
      staggerDelay = 50,
      gap = "1rem",
      padding,
      autoFocus = true,
      onOpen,
      onClose,
      onItemFocus,
      onItemActivate,
      timingFunction = "ease-out",
      closeOnClickOutside = true,
      closeOnEscape = true,
      loop = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isOpen, menuDirection, items, close } = useFABContext()
    const [focusedIndex, setFocusedIndex] = React.useState<number>(0)
    const menuRef = React.useRef<HTMLDivElement>(null)
    const itemRefs = React.useRef<Map<number, HTMLElement>>(new Map())

    // Combine refs
    React.useImperativeHandle(ref, () => menuRef.current!)

    // Call onOpen/onClose callbacks
    React.useEffect(() => {
      if (isOpen) {
        onOpen?.()
      } else {
        onClose?.()
      }
    }, [isOpen, onOpen, onClose])

    // Click outside to close
    React.useEffect(() => {
      if (!isOpen || !closeOnClickOutside) return

      const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
          // Check if click is on FAB button
          const fabButton = document.querySelector('[data-fab-button]')
          if (fabButton && !fabButton.contains(event.target as Node)) {
            close()
          }
        }
      }

      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [isOpen, closeOnClickOutside, close])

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

          case "Escape":
            if (closeOnEscape) {
              e.preventDefault()
              close()
            }
            break

          case "Enter":
          case " ":
            e.preventDefault()
            onItemActivate?.(focusedIndex)
            break

          case "Tab":
            // Allow tabbing out to close menu
            if (!e.shiftKey && focusedIndex === itemCount - 1) {
              close()
            } else if (e.shiftKey && focusedIndex === 0) {
              close()
            }
            break
        }
      }

      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }, [isOpen, focusedIndex, items.length, menuDirection, close, closeOnEscape, loop, onItemFocus, onItemActivate])

    // Generate animation classes for each item based on animation type
    const getItemAnimationClass = (itemIndex: number) => {
      const animations = {
        scale: isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0",
        slide: cn(
          menuDirection === "up" && (isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"),
          menuDirection === "down" && (isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"),
          menuDirection === "left" && (isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"),
          menuDirection === "right" && (isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")
        ),
        fade: isOpen ? "opacity-100" : "opacity-0",
        spring: cn(
          menuDirection === "up" && (isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-90 opacity-0"),
          menuDirection === "down" && (isOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-8 scale-90 opacity-0"),
          menuDirection === "left" && (isOpen ? "translate-x-0 scale-100 opacity-100" : "translate-x-8 scale-90 opacity-0"),
          menuDirection === "right" && (isOpen ? "translate-x-0 scale-100 opacity-100" : "-translate-x-8 scale-90 opacity-0")
        ),
        bounce: cn(
          menuDirection === "up" && (isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-12 scale-75 opacity-0"),
          menuDirection === "down" && (isOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-12 scale-75 opacity-0"),
          menuDirection === "left" && (isOpen ? "translate-x-0 scale-100 opacity-100" : "translate-x-12 scale-75 opacity-0"),
          menuDirection === "right" && (isOpen ? "translate-x-0 scale-100 opacity-100" : "-translate-x-12 scale-75 opacity-0")
        ),
      }
      return animations[animation]
    }

    // Compute dynamic styles
    const menuStyle: React.CSSProperties = {
      gap: gap ?? undefined,
      padding: padding ?? undefined,
    }

    // Add staggered animation delay to children and pass ref setter
    const childrenWithDelay = React.Children.map(children, (child, index) => {
      if (React.isValidElement(child)) {
        const existingStyle = (child.props as any)?.style || {}
        const existingClassName = (child.props as any)?.className || ""
        
        return React.cloneElement(child as React.ReactElement<any>, {
          className: cn(
            existingClassName,
            "transition-all will-change-[transform,opacity]",
            animation === "scale" && "origin-bottom",
            getItemAnimationClass(index)
          ),
          style: {
            ...existingStyle,
            transitionDelay: isOpen ? `${index * staggerDelay}ms` : "0ms",
            transitionDuration: `${duration}ms`,
            transitionTimingFunction: timingFunction === "spring" || timingFunction === "bounce"
              ? "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
              : timingFunction,
          },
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
      <div
        ref={menuRef}
        id="fab-menu"
        role="menu"
        aria-label="Floating action menu"
        aria-orientation={menuDirection === "up" || menuDirection === "down" ? "vertical" : "horizontal"}
        className={cn(
          "flex",
          menuDirection === "up" || menuDirection === "down" ? "flex-col" : "flex-row",
          className
        )}
        style={menuStyle}
        {...props}
      >
        {childrenWithDelay}
      </div>
    )
  }
)

FABMenu.displayName = "FABMenu"