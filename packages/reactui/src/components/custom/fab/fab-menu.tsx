"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"

export interface FABMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Animation type */
  animation?: "scale" | "slide" | "fade"
  /** Stagger delay between items (ms) */
  staggerDelay?: number
  /** Children elements */
  children?: React.ReactNode
}

export const FABMenu = React.forwardRef<HTMLDivElement, FABMenuProps>(
  (
    {
      animation = "scale",
      staggerDelay = 50,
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

    // Focus management - focus first item when menu opens
    React.useEffect(() => {
      if (isOpen && items.length > 0) {
        setFocusedIndex(0)
        // Focus first item with a slight delay for animation
        setTimeout(() => {
          const firstItem = itemRefs.current.get(0)
          firstItem?.focus()
        }, 100)
      }
    }, [isOpen, items.length])

    // Keyboard navigation
    React.useEffect(() => {
      if (!isOpen) return

      const handleKeyDown = (e: KeyboardEvent) => {
        const isVertical = menuDirection === "up" || menuDirection === "down"
        const isHorizontal = menuDirection === "left" || menuDirection === "right"
        const itemCount = items.length

        switch (e.key) {
          case "ArrowDown":
            if (isVertical) {
              e.preventDefault()
              const nextIndex = menuDirection === "up" 
                ? (focusedIndex - 1 + itemCount) % itemCount
                : (focusedIndex + 1) % itemCount
              setFocusedIndex(nextIndex)
              itemRefs.current.get(nextIndex)?.focus()
            }
            break

          case "ArrowUp":
            if (isVertical) {
              e.preventDefault()
              const prevIndex = menuDirection === "up"
                ? (focusedIndex + 1) % itemCount
                : (focusedIndex - 1 + itemCount) % itemCount
              setFocusedIndex(prevIndex)
              itemRefs.current.get(prevIndex)?.focus()
            }
            break

          case "ArrowRight":
            if (isHorizontal) {
              e.preventDefault()
              const nextIndex = menuDirection === "left"
                ? (focusedIndex - 1 + itemCount) % itemCount
                : (focusedIndex + 1) % itemCount
              setFocusedIndex(nextIndex)
              itemRefs.current.get(nextIndex)?.focus()
            }
            break

          case "ArrowLeft":
            if (isHorizontal) {
              e.preventDefault()
              const prevIndex = menuDirection === "left"
                ? (focusedIndex + 1) % itemCount
                : (focusedIndex - 1 + itemCount) % itemCount
              setFocusedIndex(prevIndex)
              itemRefs.current.get(prevIndex)?.focus()
            }
            break

          case "Home":
            e.preventDefault()
            setFocusedIndex(0)
            itemRefs.current.get(0)?.focus()
            break

          case "End":
            e.preventDefault()
            const lastIndex = itemCount - 1
            setFocusedIndex(lastIndex)
            itemRefs.current.get(lastIndex)?.focus()
            break

          case "Escape":
            e.preventDefault()
            close()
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
    }, [isOpen, focusedIndex, items.length, menuDirection, close])

    const animationClasses = {
      scale: cn(
        "transition-all duration-300 origin-bottom will-change-[transform,opacity]",
        isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0"
      ),
      slide: cn(
        "transition-all duration-300 will-change-[transform,opacity]",
        menuDirection === "up" && (isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"),
        menuDirection === "down" && (isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"),
        menuDirection === "left" && (isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"),
        menuDirection === "right" && (isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")
      ),
      fade: cn(
        "transition-opacity duration-300 will-change-[opacity]",
        isOpen ? "opacity-100" : "opacity-0"
      ),
    }

    // Add staggered animation delay to children and pass ref setter
    const childrenWithDelay = React.Children.map(children, (child, index) => {
      if (React.isValidElement(child)) {
        const existingStyle = (child.props as any)?.style || {}
        return React.cloneElement(child as React.ReactElement<any>, {
          style: {
            ...existingStyle,
            transitionDelay: isOpen ? `${index * staggerDelay}ms` : "0ms",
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

    if (!isOpen && animation !== "fade") {
      return null
    }

    return (
      <div
        ref={menuRef}
        id="fab-menu"
        role="menu"
        aria-label="Floating action menu"
        aria-orientation={menuDirection === "up" || menuDirection === "down" ? "vertical" : "horizontal"}
        className={cn(
          "flex gap-2",
          menuDirection === "up" || menuDirection === "down" ? "flex-col" : "flex-row",
          animationClasses[animation],
          !isOpen && "pointer-events-none",
          className
        )}
        {...props}
      >
        {childrenWithDelay}
      </div>
    )
  }
)

FABMenu.displayName = "FABMenu"