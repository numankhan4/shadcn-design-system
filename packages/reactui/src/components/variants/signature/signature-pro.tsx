"use client"

import * as React from "react"
import { cn } from "@c4/reactui"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@c4/reactui"
import { Button } from "@c4/reactui"
import { Card } from "@c4/reactui"
import { Input } from "@c4/reactui"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@c4/reactui"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@c4/reactui"
import { Trash2, Undo2, Redo2, Download, ChevronDown, Upload as UploadIcon } from "@c4/shad-icons"

// ============================================================================
// Types
// ============================================================================

export type SignatureMode = "draw" | "upload"

// ============================================================================
// SignaturePro - Main Component
// ============================================================================

export interface SignatureProRef {
  /** Clear the signature */
  clear: () => void
  /** Save and get the signature data URL */
  save: () => Promise<string | null>
  /** Check if signature is empty */
  isEmpty: () => boolean
  /** Undo last action (draw mode only) */
  undo: () => void
  /** Redo last action (draw mode only) */
  redo: () => void
  /** Check if can undo */
  canUndo: () => boolean
  /** Check if can redo */
  canRedo: () => boolean
  /** Get canvas element */
  getCanvas: () => HTMLCanvasElement | null
  /** Set stroke color */
  setStrokeColor: (color: string) => void
  /** Set stroke width */
  setStrokeWidth: (width: number) => void
}

export interface SignatureProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  /** Canvas width */
  width?: number
  /** Canvas height */
  height?: number
  /** Default stroke color */
  defaultStrokeColor?: string
  /** Default stroke width */
  defaultStrokeWidth?: number
  /** Background color */
  backgroundColor?: string
  /** Disable drawing */
  disabled?: boolean
  /** Enable responsive mode */
  responsive?: boolean
  /** Maintain aspect ratio when responsive */
  maintainAspectRatio?: boolean
  /** Enable velocity-based stroke width */
  velocityBased?: boolean
  /** Minimum velocity multiplier */
  minVelocity?: number
  /** Maximum velocity multiplier */
  maxVelocity?: number
  /** Available stroke colors */
  colors?: string[]
  /** Available stroke widths */
  strokeWidths?: number[]
  /** Show color picker in toolbar */
  showColorPicker?: boolean
  /** Show stroke width selector in toolbar */
  showStrokeWidth?: boolean
  /** Show undo button */
  showUndo?: boolean
  /** Show redo button */
  showRedo?: boolean
  /** Show clear button */
  showClear?: boolean
  /** Show download button */
  showDownload?: boolean
  /** Default mode (draw or upload) */
  defaultMode?: SignatureMode
  /** Show tabs for mode switching */
  showTabs?: boolean
  /** Tab labels */
  tabLabels?: {
    draw?: string
    upload?: string
  }
  /** Card className */
  cardClassName?: string
  /** Toolbar className */
  toolbarClassName?: string
  /** Callback when drawing starts */
  onDrawStart?: () => void
  /** Callback when drawing ends */
  onDrawEnd?: () => void
  /** Callback before clearing (return false to cancel) */
  onBeforeClear?: () => boolean
  /** Callback after clearing */
  onClear?: () => void
  /** Callback when canvas becomes empty */
  onEmpty?: () => void
  /** Callback when canvas has content */
  onNotEmpty?: () => void
  /** Callback when mode changes */
  onModeChange?: (mode: SignatureMode) => void
  /** Callback when file is uploaded */
  onFileUpload?: (file: File) => void
}

export const SignaturePro = React.forwardRef<SignatureProRef, SignatureProProps>(
  (
    {
      width = 480,
      height = 302,
      defaultStrokeColor = "#000000",
      defaultStrokeWidth = 2,
      backgroundColor = "transparent",
      disabled = false,
      responsive = true,
      maintainAspectRatio = true,
      velocityBased = true,
      minVelocity = 0.5,
      maxVelocity = 1.5,
      colors = ["#000000", "#1F2937", "#3B82F6", "#EF4444", "#10B981"],
      strokeWidths = [1, 2, 3, 4, 6],
      showColorPicker = true,
      showStrokeWidth = true,
      showUndo = true,
      showRedo = true,
      showClear = true,
      showDownload = true,
      defaultMode = "draw",
      showTabs = true,
      tabLabels = { draw: "Draw", upload: "Upload" },
      className,
      cardClassName,
      toolbarClassName,
      onDrawStart,
      onDrawEnd,
      onBeforeClear,
      onClear,
      onEmpty,
      onNotEmpty,
      onModeChange,
      onFileUpload,
      ...props
    },
    ref
  ) => {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const fileInputRef = React.useRef<HTMLInputElement>(null)
    const [context, setContext] = React.useState<CanvasRenderingContext2D | null>(null)
    const [isDrawing, setIsDrawing] = React.useState(false)
    const [lastPosition, setLastPosition] = React.useState<{ x: number; y: number } | null>(null)
    const [drawingHistory, setDrawingHistory] = React.useState<ImageData[]>([])
    const [redoHistory, setRedoHistory] = React.useState<ImageData[]>([])
    const [strokeColor, setStrokeColor] = React.useState(defaultStrokeColor)
    const [strokeWidth, setStrokeWidth] = React.useState(defaultStrokeWidth)
    const [mode, setMode] = React.useState<SignatureMode>(defaultMode)
    const [uploadedFile, setUploadedFile] = React.useState<string | null>(null)
    const maxHistorySize = 50

    // RAF and velocity tracking refs
    const rafIdRef = React.useRef<number | null>(null)
    const pendingDrawRef = React.useRef<{ x: number; y: number } | null>(null)
    const lastTimeRef = React.useRef<number>(0)
    const velocityRef = React.useRef<number>(0)
    const isFirstPointRef = React.useRef<boolean>(false)

    // Initialize canvas
    React.useEffect(() => {
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (ctx) {
          canvas.width = width
          canvas.height = height
          ctx.lineCap = "round"
          ctx.lineJoin = "round"
          setContext(ctx)
        }
      }
    }, [width, height])

    // Handle responsive resizing
    React.useEffect(() => {
      if (!responsive || !canvasRef.current || !containerRef.current) return

      const canvas = canvasRef.current
      const container = containerRef.current
      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (!ctx) return

      const handleResize = () => {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const tempCanvas = document.createElement('canvas')
        tempCanvas.width = canvas.width
        tempCanvas.height = canvas.height
        const tempCtx = tempCanvas.getContext('2d')
        if (tempCtx) {
          tempCtx.putImageData(imageData, 0, 0)
        }

        const containerWidth = container.clientWidth
        const aspectRatio = width / height
        const isMobile = window.innerWidth < 640

        let newWidth = width
        let newHeight = height

        if (isMobile) {
          newWidth = Math.min(containerWidth - 16, width)
          newHeight = maintainAspectRatio ? newWidth / aspectRatio : Math.min(newHeight, 250)
        }

        if (canvas.width === newWidth && canvas.height === newHeight) return

        canvas.width = newWidth
        canvas.height = newHeight

        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        ctx.strokeStyle = strokeColor
        ctx.lineWidth = strokeWidth

        if (tempCtx) {
          const scaleX = newWidth / tempCanvas.width
          const scaleY = newHeight / tempCanvas.height
          ctx.save()
          ctx.scale(scaleX, scaleY)
          ctx.drawImage(tempCanvas, 0, 0)
          ctx.restore()
        }
      }

      handleResize()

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
    }, [responsive, width, height, maintainAspectRatio, strokeColor, strokeWidth])

    // Update stroke style
    React.useEffect(() => {
      if (context) {
        context.strokeStyle = strokeColor
        context.lineWidth = strokeWidth
      }
    }, [context, strokeColor, strokeWidth])

    const isEmpty = React.useCallback(() => {
      if (mode === "draw" && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (!ctx) return true
        
        const pixelData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
        const data = pixelData.data
        
        for (let i = 3; i < data.length; i += 16) {
          if (data[i] !== 0) return false
        }
        return true
      } else if (mode === "upload") {
        return uploadedFile === null
      }
      return true
    }, [mode, uploadedFile])

    const clear = React.useCallback(() => {
      if (onBeforeClear && onBeforeClear() === false) {
        return
      }

      if (mode === "draw" && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          const wasEmpty = isEmpty()
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
          setDrawingHistory([])
          setRedoHistory([])
          
          onClear?.()
          if (!wasEmpty) {
            onEmpty?.()
          }
        }
      } else if (mode === "upload") {
        setUploadedFile(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
        onClear?.()
        onEmpty?.()
      }
    }, [mode, onBeforeClear, onClear, onEmpty, isEmpty])

    const saveToHistory = React.useCallback(() => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
          setDrawingHistory(prev => {
            const newHistory = [...prev, imageData]
            if (newHistory.length > maxHistorySize) {
              return newHistory.slice(-maxHistorySize)
            }
            return newHistory
          })
          setRedoHistory([])
        }
      }
    }, [maxHistorySize])

    const undo = React.useCallback(() => {
      if (canvasRef.current && drawingHistory.length > 0) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          const currentState = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
          setRedoHistory(prev => [...prev, currentState])
          
          setDrawingHistory(prev => {
            const newHistory = prev.slice(0, -1)
            const previousState = newHistory[newHistory.length - 1]
            
            if (previousState) {
              ctx.putImageData(previousState, 0, 0)
            } else {
              ctx.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height)
              onEmpty?.()
            }
            
            return newHistory
          })
        }
      }
    }, [drawingHistory, onEmpty])

    const redo = React.useCallback(() => {
      if (canvasRef.current && redoHistory.length > 0) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          const nextState = redoHistory[redoHistory.length - 1]
          ctx.putImageData(nextState, 0, 0)
          setDrawingHistory(prev => [...prev, nextState])
          setRedoHistory(prev => prev.slice(0, -1))
        }
      }
    }, [redoHistory])

    const canUndo = React.useCallback(() => {
      return mode === "draw" && drawingHistory.length > 0
    }, [mode, drawingHistory])

    const canRedo = React.useCallback(() => {
      return mode === "draw" && redoHistory.length > 0
    }, [mode, redoHistory])

    const save = React.useCallback(async (): Promise<string | null> => {
      if (mode === "draw" && canvasRef.current) {
        return canvasRef.current.toDataURL("image/png")
      } else if (mode === "upload" && uploadedFile) {
        return uploadedFile
      }
      return null
    }, [mode, uploadedFile])

    const getCanvas = React.useCallback(() => {
      return canvasRef.current
    }, [])

    const handleDownload = React.useCallback(async () => {
      const dataUrl = await save()
      if (dataUrl) {
        const link = document.createElement('a')
        link.href = dataUrl
        link.download = `signature-${Date.now()}.png`
        link.click()
      }
    }, [save])

    // Expose ref methods
    React.useImperativeHandle(ref, () => ({
      clear,
      save,
      isEmpty,
      undo,
      redo,
      canUndo,
      canRedo,
      getCanvas,
      setStrokeColor,
      setStrokeWidth,
    }), [clear, save, isEmpty, undo, redo, canUndo, canRedo, getCanvas])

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
      if (disabled || !context) return

      if ("touches" in event && event.touches.length > 1) {
        return
      }

      event.preventDefault()
      const coords = getCoordinates(event)
      if (!coords) return

      const wasEmpty = isEmpty()
      
      setIsDrawing(true)
      setLastPosition(coords)
      lastTimeRef.current = Date.now()
      velocityRef.current = 0
      isFirstPointRef.current = true
      
      context.beginPath()
      context.moveTo(coords.x, coords.y)
      
      onDrawStart?.()
      
      if (wasEmpty) {
        onNotEmpty?.()
      }
    }

    const draw = (event: React.MouseEvent | React.TouchEvent) => {
      if (!isDrawing || !context || !lastPosition || disabled) return

      event.preventDefault()
      const coords = getCoordinates(event)
      if (!coords) return

      const currentTime = Date.now()
      const timeDelta = currentTime - lastTimeRef.current
      
      if (timeDelta > 0) {
        const distance = Math.sqrt(
          Math.pow(coords.x - lastPosition.x, 2) + 
          Math.pow(coords.y - lastPosition.y, 2)
        )
        const currentVelocity = distance / timeDelta
        velocityRef.current = velocityRef.current * 0.7 + currentVelocity * 0.3
      }

      pendingDrawRef.current = coords
      
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          const pending = pendingDrawRef.current
          if (pending && lastPosition && context) {
            if (isFirstPointRef.current) {
              isFirstPointRef.current = false
              setLastPosition(pending)
              lastTimeRef.current = Date.now()
              rafIdRef.current = null
              return
            }
            
            if (velocityBased) {
              const velocityMultiplier = Math.max(
                minVelocity,
                Math.min(maxVelocity, maxVelocity - velocityRef.current * 10)
              )
              context.lineWidth = strokeWidth * velocityMultiplier
            }
            
            const midPoint = {
              x: (lastPosition.x + pending.x) / 2,
              y: (lastPosition.y + pending.y) / 2
            }
            
            context.quadraticCurveTo(
              lastPosition.x,
              lastPosition.y,
              midPoint.x,
              midPoint.y
            )
            context.stroke()
            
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
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
        
        context.closePath()
        setIsDrawing(false)
        setLastPosition(null)
        pendingDrawRef.current = null
        velocityRef.current = 0
        
        context.lineWidth = strokeWidth
        
        saveToHistory()
        onDrawEnd?.()
      }
    }

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string
          setUploadedFile(dataUrl)
          onFileUpload?.(file)
          onNotEmpty?.()
        }
        reader.readAsDataURL(file)
      }
    }

    const handleModeChange = (newMode: string) => {
      const signatureMode = newMode as SignatureMode
      setMode(signatureMode)
      onModeChange?.(signatureMode)
    }

    // Cleanup on unmount
    React.useEffect(() => {
      return () => {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
        }
        if (isDrawing) {
          setIsDrawing(false)
          setLastPosition(null)
        }
      }
    }, [isDrawing])

    // Keyboard shortcuts
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (disabled || mode !== "draw") return

        if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
          if (canUndo()) {
            event.preventDefault()
            undo()
          }
        }
        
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
    }, [disabled, mode, undo, redo, canUndo, canRedo])

    return (
      <Card className={cn("w-full max-w-2xl overflow-hidden border border-border", cardClassName)} {...props}>
        {showTabs && (
          <Tabs value={mode} onValueChange={handleModeChange} className="w-full">
            <div className="flex items-center justify-center border-b border-border px-4 py-2.5">
              <TabsList className="bg-transparent rounded-none p-0 h-auto w-auto justify-center">
                <TabsTrigger 
                  value="draw" 
                  disabled={disabled}
                  className={cn(
                    "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer text-base font-medium",
                    "data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                    "px-2 py-1 transition-colors whitespace-nowrap"
                  )}
                >
                  {tabLabels.draw}
                </TabsTrigger>
                <TabsTrigger 
                  value="upload" 
                  disabled={disabled}
                  className={cn(
                    "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer text-base font-medium",
                    "data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                    "px-2 py-1 transition-colors whitespace-nowrap"
                  )}
                >
                  {tabLabels.upload}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="draw" className="m-0">
              <div 
                ref={containerRef}
                className="flex items-center justify-center p-4"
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
                    "touch-none cursor-crosshair border border-border rounded-md",
                    "bg-white dark:bg-gray-900",
                    responsive && "max-w-full h-auto",
                    disabled && "cursor-not-allowed opacity-50",
                    className
                  )}
                  style={{ 
                    backgroundColor,
                    touchAction: 'none',
                    WebkitUserSelect: 'none',
                    userSelect: 'none'
                  }}
                />
              </div>
            </TabsContent>

            <TabsContent value="upload" className="m-0 p-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col items-center justify-center">
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={disabled}
                />
                {uploadedFile ? (
                  <div className="w-full">
                    <img 
                      src={uploadedFile} 
                      alt="Uploaded signature" 
                      className="max-w-full h-auto mx-auto border border-border rounded"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <UploadIcon className="h-12 w-12 mx-auto text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium mb-1">Upload signature</p>
                      <p className="text-sm text-muted-foreground">
                        Drag and drop your signature image here, or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        PNG, JPEG, GIF up to 5MB each (max 10 files)
                      </p>
                    </div>
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={disabled}
                      className="mt-4"
                    >
                      <UploadIcon className="h-4 w-4 mr-2" />
                      Select Images
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        )}

        {/* Toolbar */}
        <div className={cn(
          "flex flex-wrap items-center gap-2 border-t border-border px-4 py-2.5",
          toolbarClassName
        )}>
          {mode === "draw" && showColorPicker && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={disabled}>
                  <span 
                    className="w-4 h-4 rounded-full border border-border mr-2" 
                    style={{ backgroundColor: strokeColor }}
                  />
                  Color
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {colors.map((color) => (
                  <DropdownMenuItem 
                    key={color} 
                    onClick={() => setStrokeColor(color)}
                    className="flex items-center gap-2"
                  >
                    <span 
                      className="w-4 h-4 rounded-full border border-border" 
                      style={{ backgroundColor: color }}
                    />
                    {color}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {mode === "draw" && showStrokeWidth && (
            <Select 
              value={String(strokeWidth)} 
              onValueChange={(value) => setStrokeWidth(Number(value))}
              disabled={disabled}
            >
              <SelectTrigger className="w-[120px] h-8">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                {strokeWidths.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    Size {size}px
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <div className="flex-1" />

          {mode === "draw" && showUndo && (
            <Button 
              variant="outline" 
              size="icon"
              onClick={undo}
              disabled={disabled || !canUndo()}
              className="h-8 w-8"
            >
              <Undo2 className="h-4 w-4" />
            </Button>
          )}

          {mode === "draw" && showRedo && (
            <Button 
              variant="outline" 
              size="icon"
              onClick={redo}
              disabled={disabled || !canRedo()}
              className="h-8 w-8"
            >
              <Redo2 className="h-4 w-4" />
            </Button>
          )}

          {showClear && (
            <Button 
              variant="outline" 
              size="icon"
              onClick={clear}
              disabled={disabled || isEmpty()}
              className="h-8 w-8"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

          {showDownload && (
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleDownload}
              disabled={disabled || isEmpty()}
              className="h-8 w-8"
            >
              <Download className="h-4 w-4" />
            </Button>
          )}
        </div>
      </Card>
    )
  }
)

SignaturePro.displayName = "SignaturePro"

/*
Usage Examples:

// Simple usage
import { SignaturePro, type SignatureProRef } from "@c4/component-variants/signature"

function BasicSignature() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  return (
    <SignaturePro ref={signatureRef} />
  )
}

// With custom configuration
function CustomSignature() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  return (
    <SignaturePro 
      ref={signatureRef}
      width={600}
      height={400}
      defaultStrokeColor="#3B82F6"
      defaultStrokeWidth={3}
      colors={["#000000", "#3B82F6", "#EF4444"]}
      strokeWidths={[1, 2, 3, 5, 7]}
      onDrawEnd={() => console.log("Drawing ended")}
    />
  )
}

// Without tabs (canvas only with toolbar)
function MinimalSignature() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  return (
    <SignaturePro 
      ref={signatureRef}
      showTabs={false}
    />
  )
}

// Programmatic control
function ControlledSignature() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  const handleSave = async () => {
    const dataUrl = await signatureRef.current?.save()
    console.log("Signature data:", dataUrl)
  }

  const handleClear = () => {
    signatureRef.current?.clear()
  }

  return (
    <div>
      <SignaturePro ref={signatureRef} />
      <div className="mt-4">
        <Button onClick={handleSave}>Save Externally</Button>
        <Button onClick={handleClear}>Clear Externally</Button>
      </div>
    </div>
  )
}
*/
