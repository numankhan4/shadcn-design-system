"use client"

import * as React from "react"
import { useSignatureContext } from "./signature-context-pro"

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Throttle helper function
function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  let lastResult: ReturnType<T>
  
  return function(this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      inThrottle = true
      lastResult = func.apply(this, args)
      setTimeout(() => inThrottle = false, limit)
    }
    return lastResult
  }
}

export interface SignatureCanvasProps extends Omit<React.CanvasHTMLAttributes<HTMLCanvasElement>, "width" | "height"> {
  /** Canvas width (will be responsive on mobile) */
  width?: number
  /** Canvas height (will scale proportionally on mobile) */
  height?: number
  /** Background color */
  backgroundColor?: string
  /** Throttle drawing events (ms) - lower = smoother but more CPU */
  throttleMs?: number
  /** Enable velocity-based stroke width */
  velocityBased?: boolean
  /** Minimum velocity multiplier */
  minVelocity?: number
  /** Maximum velocity multiplier */
  maxVelocity?: number
  /** Container wrapper className */
  containerClassName?: string
  /** Canvas border className */
  borderClassName?: string
  /** Enable responsive mode (default: true) */
  responsive?: boolean
  /** Maintain aspect ratio on mobile (default: true) */
  maintainAspectRatio?: boolean
}

export const SignatureCanvas = React.forwardRef<HTMLCanvasElement, SignatureCanvasProps>(
  (
    {
      width = 480,
      height = 302,
      backgroundColor = "transparent",
      throttleMs = 16, // ~60fps by default
      velocityBased = true, // Enable velocity-based strokes by default
      minVelocity = 0.5, // Minimum width multiplier for fast strokes
      maxVelocity = 1.5, // Maximum width multiplier for slow strokes
      responsive = true, // Enable responsive mode by default
      maintainAspectRatio = true, // Maintain aspect ratio on mobile
      className,
      containerClassName,
      borderClassName,
      ...props
    },
    forwardedRef
  ) => {
    const {
      canvasRef,
      isDrawing,
      setIsDrawing,
      strokeColor,
      strokeWidth,
      mode,
      disabled,
      strokes,
      currentStroke,
      startNewStroke,
      addPointToCurrentStroke,
      finishCurrentStroke,
      redrawCanvas,
      onDrawStart,
      onDrawEnd,
      onNotEmpty,
      isEmpty,
      undo,
      redo,
      canUndo,
      canRedo,
    } = useSignatureContext()

    const [context, setContext] = React.useState<CanvasRenderingContext2D | null>(null)
    const [lastPosition, setLastPosition] = React.useState<{ x: number; y: number } | null>(null)
    const containerRef = React.useRef<HTMLDivElement>(null)
    
    // Use ref to track RAF for better performance
    const rafIdRef = React.useRef<number | null>(null)
    const pendingDrawRef = React.useRef<{ x: number; y: number } | null>(null)
    
    // Velocity tracking for variable stroke width
    const lastTimeRef = React.useRef<number>(0)
    const velocityRef = React.useRef<number>(0)
    
    // Track if this is the first point to avoid initial dot
    const isFirstPointRef = React.useRef<boolean>(false)

    // Initialize canvas context and dimensions (only once)
    React.useEffect(() => {
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (ctx) {
          // Set physical canvas size
          canvas.width = width
          canvas.height = height
          
          // Configure drawing settings
          ctx.lineCap = "round"
          ctx.lineJoin = "round"
          
          setContext(ctx)
        }
      }
    }, [canvasRef, width, height])

    // Handle responsive canvas resizing
    React.useEffect(() => {
      if (!responsive || !canvasRef.current || !containerRef.current) return

      const canvas = canvasRef.current
      const container = containerRef.current
      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (!ctx) return

      const handleResize = () => {
        // Save current canvas content
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const tempCanvas = document.createElement('canvas')
        tempCanvas.width = canvas.width
        tempCanvas.height = canvas.height
        const tempCtx = tempCanvas.getContext('2d')
        if (tempCtx) {
          tempCtx.putImageData(imageData, 0, 0)
        }

        // Get container width
        const containerWidth = container.clientWidth
        const aspectRatio = width / height
        const isMobile = window.innerWidth < 640

        // Calculate new dimensions
        let newWidth = width  // Default to original width
        let newHeight = height // Default to original height

        if (isMobile) {
          // Mobile: scale down to fit container
          newWidth = Math.min(containerWidth - 16, width) // 16px padding on mobile
          newHeight = maintainAspectRatio ? newWidth / aspectRatio : Math.min(newHeight, 250)
        } else {
          // Desktop: use original dimensions
          newWidth = width
          newHeight = height
        }

        // Only resize if dimensions changed
        if (canvas.width === newWidth && canvas.height === newHeight) return

        // Set canvas size
        canvas.width = newWidth
        canvas.height = newHeight

        // Restore drawing settings
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        ctx.strokeStyle = strokeColor
        ctx.lineWidth = strokeWidth

        // Restore canvas content with scaling
        if (tempCtx) {
          const scaleX = newWidth / tempCanvas.width
          const scaleY = newHeight / tempCanvas.height
          ctx.save()
          ctx.scale(scaleX, scaleY)
          ctx.drawImage(tempCanvas, 0, 0)
          ctx.restore()
        }
      }

      // Initial resize
      handleResize()

      // Add resize listener with debounce
      let resizeTimeout: NodeJS.Timeout
      const debouncedResize = () => {
        clearTimeout(resizeTimeout)
        resizeTimeout = setTimeout(handleResize, 150)
      }

      window.addEventListener('resize', debouncedResize)
      return () => {
        window.removeEventListener('resize', debouncedResize)
        clearTimeout(resizeTimeout)
      }
    }, [responsive, width, height, maintainAspectRatio, canvasRef]) // Removed strokeColor and strokeWidth from dependencies

    // Update stroke style when color or width changes (without resizing canvas)
    React.useEffect(() => {
      if (context) {
        context.strokeStyle = strokeColor
        context.lineWidth = strokeWidth
      }
    }, [context, strokeColor, strokeWidth])

    const getCoordinates = (event: React.MouseEvent | React.TouchEvent) => {
      if (!canvasRef.current) return null

      const canvas = canvasRef.current
      const rect = canvas.getBoundingClientRect()
      const scaleX = canvas.width / rect.width
      const scaleY = canvas.height / rect.height

      let clientX: number
      let clientY: number

      if ("touches" in event) {
        clientX = event.touches[0].clientX
        clientY = event.touches[0].clientY
      } else {
        clientX = event.clientX
        clientY = event.clientY
      }

      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      }
    }

    const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
      if (disabled || mode !== "draw" || !context) return

      // Prevent multi-touch interference
      if ("touches" in event && event.touches.length > 1) {
        return
      }

      event.preventDefault()
      const coords = getCoordinates(event)
      if (!coords) return

      const wasEmpty = isEmpty?.()
      
      setIsDrawing(true)
      setLastPosition(coords)
      lastTimeRef.current = Date.now()
      velocityRef.current = 0
      isFirstPointRef.current = true
      
      // Start a new stroke in context
      startNewStroke()
      
      // Add first point
      addPointToCurrentStroke({ x: coords.x, y: coords.y })
      
      // Start a new path
      context.beginPath()
      context.moveTo(coords.x, coords.y)
      
      // Call onDrawStart callback
      onDrawStart?.()
      
      // If canvas was empty and now has content, call onNotEmpty
      if (wasEmpty) {
        onNotEmpty?.()
      }
    }

    const draw = (event: React.MouseEvent | React.TouchEvent) => {
      if (!isDrawing || !context || !lastPosition || disabled) return

      event.preventDefault()
      const coords = getCoordinates(event)
      if (!coords) return

      // Calculate velocity for variable stroke width
      const currentTime = Date.now()
      const timeDelta = currentTime - lastTimeRef.current
      
      if (timeDelta > 0) {
        const distance = Math.sqrt(
          Math.pow(coords.x - lastPosition.x, 2) + 
          Math.pow(coords.y - lastPosition.y, 2)
        )
        const currentVelocity = distance / timeDelta
        
        // Smooth velocity with exponential moving average
        velocityRef.current = velocityRef.current * 0.7 + currentVelocity * 0.3
      }

      // Store pending draw and use RAF for smooth performance
      pendingDrawRef.current = coords
      
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          const pending = pendingDrawRef.current
          if (pending && lastPosition && context) {
            // Skip drawing on the first point to avoid initial dot
            if (isFirstPointRef.current) {
              isFirstPointRef.current = false
              setLastPosition(pending)
              lastTimeRef.current = Date.now()
              rafIdRef.current = null
              return
            }
            
            // Add point to current stroke
            addPointToCurrentStroke({ x: pending.x, y: pending.y })
            
            // Don't apply velocity-based width during drawing
            // The canvas will be redrawn from strokes with constant width
            // This ensures consistency between live drawing and redrawn strokes
            
            // Use quadratic curve for smooth lines instead of straight lineTo
            // Calculate midpoint between last position and current position
            const midPoint = {
              x: (lastPosition.x + pending.x) / 2,
              y: (lastPosition.y + pending.y) / 2
            }
            
            // Draw smooth quadratic curve
            context.quadraticCurveTo(
              lastPosition.x,
              lastPosition.y,
              midPoint.x,
              midPoint.y
            )
            context.stroke()
            
            // Start new path from midpoint for continuous smooth drawing
            context.beginPath()
            context.moveTo(midPoint.x, midPoint.y)
            
            setLastPosition(pending)
            lastTimeRef.current = Date.now()
          }
          rafIdRef.current = null
        })
      }
    }

    const stopDrawing = () => {
      if (isDrawing && context) {
        // Cancel any pending RAF
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
        
        context.closePath()
        setIsDrawing(false)
        setLastPosition(null)
        pendingDrawRef.current = null
        velocityRef.current = 0
        
        // Reset lineWidth to original
        context.lineWidth = strokeWidth
        
        // Finish current stroke and save to history
        finishCurrentStroke()
        
        // Call onDrawEnd callback
        onDrawEnd?.()
      }
    }

    // Cleanup on unmount
    React.useEffect(() => {
      return () => {
        // Cancel RAF on unmount
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
        }
        if (isDrawing) {
          setIsDrawing(false)
          setLastPosition(null)
        }
      }
    }, [isDrawing, setIsDrawing])

    // Keyboard shortcuts for undo/redo
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        // Only handle keyboard shortcuts in draw mode and when not disabled
        if (mode !== "draw" || disabled) return

        // Ctrl+Z or Cmd+Z for undo
        if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
          if (canUndo()) {
            event.preventDefault()
            undo()
          }
        }
        
        // Ctrl+Y or Cmd+Y or Ctrl+Shift+Z for redo
        if (
          ((event.ctrlKey || event.metaKey) && event.key === 'y') ||
          ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'z')
        ) {
          if (canRedo()) {
            event.preventDefault()
            redo()
          }
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => {
        window.removeEventListener('keydown', handleKeyDown)
      }
    }, [mode, disabled, undo, redo, canUndo, canRedo])

    // Merge refs
    React.useImperativeHandle(forwardedRef, () => canvasRef.current as HTMLCanvasElement)

    return (
      <div
        id="signature-draw-panel"
        role="tabpanel"
        aria-labelledby="signature-draw-tab"
        className={cn(
          responsive ? "" : "",
          mode !== "draw" && "hidden",
          containerClassName
        )}
      >
        <div 
          ref={containerRef}
          className={cn(
            "flex items-center justify-center",
            responsive && "w-full"
          )}
        >
          <canvas
            ref={canvasRef}
            width={width}
            height={height}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className={cn(
              "touch-none cursor-crosshair",
              "bg-white dark:bg-gray-900",
              responsive && "max-w-full h-auto",
              disabled && "cursor-not-allowed",
              borderClassName,
              className
            )}
            style={{ 
              backgroundColor,
              touchAction: 'none', // Prevent scrolling/zooming during drawing
              WebkitUserSelect: 'none', // Prevent text selection on iOS
              userSelect: 'none'
            }}
            {...props}
          />
        </div>
      </div>
    )
  }
)

SignatureCanvas.displayName = "SignatureCanvas"

