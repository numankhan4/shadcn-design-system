"use client"

import * as React from "react"
import { 
  SignatureContextProvider, 
  SignatureMode, 
  SignatureValue,
  SignatureFile,
  Stroke,
  Point
} from "./signature-context-pro"

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface SignatureRootRef {
  /** Clear the signature (canvas or uploaded files) */
  clear: () => void
  /** Save and get the signature data URL */
  save: () => Promise<string | null>
  /** Accept the signature (calls save and marks as accepted) */
  accept: () => Promise<string | null>
  /** Check if signature is empty */
  isEmpty: () => boolean
  /** Undo last action (draw mode only) */
  undo: () => void
  /** Redo last action (draw mode only) */
  redo: () => void
}

export interface SignatureRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  /** Default mode (draw or upload) */
  defaultMode?: SignatureMode
  /** Controlled mode */
  mode?: SignatureMode
  /** Mode change callback */
  onModeChange?: (mode: SignatureMode) => void
  /** Signature value */
  value?: SignatureValue
  /** Default signature value */
  defaultValue?: SignatureValue
  /** Change callback */
  onChange?: (value: SignatureValue) => void
  /** Max files for upload mode */
  maxFiles?: number
  /** Max file size in bytes */
  maxFileSize?: number
  /** Accepted file formats */
  acceptedFormats?: string[]
  /** Disable the entire component */
  disabled?: boolean
  /** Default stroke color */
  defaultStrokeColor?: string
  /** Default stroke width */
  defaultStrokeWidth?: number
  /** Show tabs for mode switching */
  showTabs?: boolean
  /** Callback when drawing starts */
  onDrawStart?: () => void
  /** Callback when drawing ends */
  onDrawEnd?: () => void
  /** Callback before clearing (return false to cancel) */
  onBeforeClear?: () => boolean
  /** Callback after clearing */
  onClear?: () => void
  /** Callback before save (return false to cancel) */
  onBeforeSave?: () => boolean
  /** Callback after save with dataUrl */
  onSave?: (dataUrl: string) => void
  /** Callback when undo is triggered */
  onUndo?: () => void
  /** Callback when redo is triggered */
  onRedo?: () => void
  /** Callback when canvas becomes empty */
  onEmpty?: () => void
  /** Callback when canvas has content */
  onNotEmpty?: () => void
  /** Callback when signature is accepted/confirmed */
  onAccept?: (dataUrl: string) => void
  /** Show accept button in toolbar */
  showAcceptButton?: boolean
  /** Label for accept button */
  acceptButtonLabel?: string
}

export const SignatureRoot = React.forwardRef<SignatureRootRef, SignatureRootProps>(
  (
    {
      defaultMode = "draw",
      mode: controlledMode,
      onModeChange,
      value: controlledValue,
      defaultValue,
      onChange,
      maxFiles = 10,
      maxFileSize = 5 * 1024 * 1024, // 5MB
      acceptedFormats = ["image/png", "image/jpeg", "image/gif"],
      disabled = false,
      defaultStrokeColor = "#1F2937",
      defaultStrokeWidth = 2,
      showTabs = true,
      onDrawStart,
      onDrawEnd,
      onBeforeClear,
      onClear,
      onBeforeSave,
      onSave,
      onUndo,
      onRedo,
      onEmpty,
      onNotEmpty,
      onAccept,
      showAcceptButton = false,
      acceptButtonLabel = "Accept Signature",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isControlledMode = controlledMode !== undefined
    const isControlledValue = controlledValue !== undefined

    // Mode state
    const [internalMode, setInternalMode] = React.useState<SignatureMode>(defaultMode)
    const mode = isControlledMode ? controlledMode : internalMode

    // Signature value state
    const [internalValue, setInternalValue] = React.useState<SignatureValue>(defaultValue || null)
    const signature = isControlledValue ? controlledValue : internalValue

    // Drawing state
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
    const [isDrawing, setIsDrawing] = React.useState(false)
    const [strokeColor, setStrokeColor] = React.useState(defaultStrokeColor)
    const [strokeWidth, setStrokeWidth] = React.useState(defaultStrokeWidth)

    // Upload state
    const [uploadedFiles, setUploadedFiles] = React.useState<SignatureFile[]>([])

    // Stroke management
    const [strokes, setStrokes] = React.useState<Stroke[]>([])
    const [currentStroke, setCurrentStroke] = React.useState<Stroke | null>(null)
    
    // Drawing history for undo/redo (with max limit to prevent memory issues)
    const [strokeHistory, setStrokeHistory] = React.useState<Stroke[][]>([])
    const [redoHistory, setRedoHistory] = React.useState<Stroke[][]>([])
    const maxHistorySize = 50 // Prevent memory leaks with large histories

    // Acceptance state
    const [isAccepted, setIsAccepted] = React.useState(false)

    const handleModeChange = React.useCallback((newMode: SignatureMode) => {
      if (!isControlledMode) {
        setInternalMode(newMode)
      }
      onModeChange?.(newMode)
    }, [isControlledMode, onModeChange])

    const handleSignatureChange = React.useCallback((newValue: SignatureValue) => {
      if (!isControlledValue) {
        setInternalValue(newValue)
      }
      onChange?.(newValue)
    }, [isControlledValue, onChange])

    const isEmpty = React.useCallback(() => {
      if (mode === "draw") {
        return strokes.length === 0
      } else if (mode === "upload") {
        return uploadedFiles.length === 0
      }
      return true
    }, [mode, strokes, uploadedFiles])

    const clear = React.useCallback(() => {
      // Call onBeforeClear and check if it returns false to cancel
      if (onBeforeClear && onBeforeClear() === false) {
        return
      }

      if (mode === "draw" && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          const wasEmpty = isEmpty()
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
          setStrokes([])
          setCurrentStroke(null)
          setStrokeHistory([])
          setRedoHistory([])
          handleSignatureChange(null)
          
          // Call callbacks
          onClear?.()
          if (!wasEmpty) {
            onEmpty?.()
          }
          
          // Reset accepted state
          setIsAccepted(false)
        }
      } else if (mode === "upload") {
        const wasEmpty = isEmpty()
        setUploadedFiles([])
        handleSignatureChange(null)
        
        // Call callbacks
        onClear?.()
        if (!wasEmpty) {
          onEmpty?.()
        }
        
        // Reset accepted state
        setIsAccepted(false)
      }
    }, [mode, handleSignatureChange, onBeforeClear, onClear, onEmpty, isEmpty])

    // Redraw canvas from strokes
    const redrawCanvas = React.useCallback(() => {
      if (!canvasRef.current) return
      const ctx = canvasRef.current.getContext("2d")
      if (!ctx) return
      
      // Clear canvas
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      
      // Redraw all strokes
      strokes.forEach(stroke => {
        if (stroke.points.length < 2) return
        
        ctx.strokeStyle = stroke.color
        ctx.lineWidth = stroke.width
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        
        ctx.beginPath()
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
        
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y)
        }
        
        ctx.stroke()
      })
    }, [strokes])

    // Start a new stroke
    const startNewStroke = React.useCallback(() => {
      const newStroke: Stroke = {
        id: `stroke-${Date.now()}-${Math.random()}`,
        points: [],
        color: strokeColor,
        width: strokeWidth,
        timestamp: Date.now()
      }
      setCurrentStroke(newStroke)
    }, [strokeColor, strokeWidth])

    // Add point to current stroke
    const addPointToCurrentStroke = React.useCallback((point: Point) => {
      setCurrentStroke(prev => {
        if (!prev) return null
        return {
          ...prev,
          points: [...prev.points, point]
        }
      })
    }, [])

    // Finish current stroke and add to history
    const finishCurrentStroke = React.useCallback(() => {
      if (!currentStroke || currentStroke.points.length === 0) {
        setCurrentStroke(null)
        return
      }
      
      // Add stroke to strokes array
      setStrokes(prev => [...prev, currentStroke])
      
      // Save to history for undo
      setStrokeHistory(prev => {
        const newHistory = [...prev, [...strokes, currentStroke]]
        // Limit history size to prevent memory issues
        if (newHistory.length > maxHistorySize) {
          return newHistory.slice(-maxHistorySize)
        }
        return newHistory
      })
      
      // Clear redo history when new stroke is made
      setRedoHistory([])
      
      // Clear current stroke
      setCurrentStroke(null)
      
      // Notify that canvas is not empty
      if (strokes.length === 0 && currentStroke.points.length > 0) {
        onNotEmpty?.()
      }
    }, [currentStroke, strokes, maxHistorySize, onNotEmpty])

    // Update all strokes with new color
    const updateAllStrokesColor = React.useCallback((color: string) => {
      setStrokes(prev => prev.map(stroke => ({ ...stroke, color })))
      setStrokeColor(color)
    }, [])

    // Update all strokes with new width
    const updateAllStrokesWidth = React.useCallback((width: number) => {
      setStrokes(prev => prev.map(stroke => ({ ...stroke, width })))
      setStrokeWidth(width)
    }, [])

    const saveToHistory = React.useCallback(() => {
      // History is now saved in finishCurrentStroke
      // Keep this for backward compatibility
    }, [])

    const undo = React.useCallback(() => {
      if (mode === "draw" && strokeHistory.length > 0) {
        // Save current state to redo history
        setRedoHistory(prev => [...prev, strokes])
        
        // Remove the current state from undo history and restore previous
        setStrokeHistory(prev => {
          const newHistory = prev.slice(0, -1)
          const previousState = newHistory[newHistory.length - 1]
          
          if (previousState) {
            setStrokes(previousState)
          } else {
            setStrokes([])
            // Canvas is now empty after undo
            onEmpty?.()
          }
          
          return newHistory
        })
        
        // Call onUndo callback
        onUndo?.()
      }
    }, [mode, strokeHistory, strokes, onUndo, onEmpty])

    const redo = React.useCallback(() => {
      if (mode === "draw" && redoHistory.length > 0) {
        // Get the last redo state
        const nextState = redoHistory[redoHistory.length - 1]
        
        // Apply it
        setStrokes(nextState)
        
        // Move it back to undo history
        setStrokeHistory(prev => [...prev, nextState])
        
        // Remove from redo history
        setRedoHistory(prev => prev.slice(0, -1))
        
        // Call onRedo callback
        onRedo?.()
      }
    }, [mode, redoHistory, onRedo])

    const canUndo = React.useCallback(() => {
      return mode === "draw" && strokeHistory.length > 0
    }, [mode, strokeHistory])

    const canRedo = React.useCallback(() => {
      return mode === "draw" && redoHistory.length > 0
    }, [mode, redoHistory])
    
    // Redraw canvas whenever strokes change
    React.useEffect(() => {
      if (!canvasRef.current) return
      const ctx = canvasRef.current.getContext("2d")
      if (!ctx) return
      
      // Clear canvas
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      
      // Redraw all strokes
      strokes.forEach(stroke => {
        if (stroke.points.length < 2) return
        
        ctx.strokeStyle = stroke.color
        ctx.lineWidth = stroke.width
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        
        ctx.beginPath()
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
        
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y)
        }
        
        ctx.stroke()
      })
    }, [strokes])

    const save = React.useCallback(async (): Promise<string | null> => {
      // Call onBeforeSave and check if it returns false to cancel
      if (onBeforeSave && onBeforeSave() === false) {
        return null
      }

      if (mode === "draw" && canvasRef.current) {
        const dataUrl = canvasRef.current.toDataURL("image/png")
        handleSignatureChange(dataUrl)
        
        // Call onSave callback
        onSave?.(dataUrl)
        
        return dataUrl
      } else if (mode === "upload" && uploadedFiles.length > 0) {
        const dataUrl = uploadedFiles[0].preview
        
        // Call onSave callback
        onSave?.(dataUrl)
        
        return dataUrl
      }
      return null
    }, [mode, uploadedFiles, handleSignatureChange, onBeforeSave, onSave])

    const accept = React.useCallback(async (): Promise<string | null> => {
      // First save the signature
      const dataUrl = await save()
      
      if (dataUrl) {
        // Mark as accepted
        setIsAccepted(true)
        
        // Call onAccept callback
        onAccept?.(dataUrl)
        
        return dataUrl
      }
      
      return null
    }, [save, onAccept])

    // Expose methods via ref
    React.useImperativeHandle(ref, () => ({
      clear,
      save,
      accept,
      isEmpty,
      undo,
      redo,
    }), [clear, save, accept, isEmpty, undo, redo])

    const contextValue = React.useMemo(
      () => ({
        mode,
        setMode: handleModeChange,
        canvasRef,
        isDrawing,
        setIsDrawing,
        strokeColor,
        setStrokeColor,
        strokeWidth,
        setStrokeWidth,
        strokes,
        currentStroke,
        addPointToCurrentStroke,
        finishCurrentStroke,
        startNewStroke,
        updateAllStrokesColor,
        updateAllStrokesWidth,
        redrawCanvas,
        signature,
        setSignature: handleSignatureChange,
        uploadedFiles,
        setUploadedFiles,
        saveToHistory,
        clear,
        undo,
        redo,
        save,
        accept,
        isEmpty,
        canUndo,
        canRedo,
        isAccepted,
        showAcceptButton,
        acceptButtonLabel,
        maxFiles,
        maxFileSize,
        acceptedFormats,
        disabled,
        onDrawStart,
        onDrawEnd,
        onNotEmpty,
      }),
      [
        mode,
        handleModeChange,
        isDrawing,
        strokeColor,
        strokeWidth,
        strokes,
        currentStroke,
        addPointToCurrentStroke,
        finishCurrentStroke,
        startNewStroke,
        updateAllStrokesColor,
        updateAllStrokesWidth,
        redrawCanvas,
        signature,
        handleSignatureChange,
        uploadedFiles,
        saveToHistory,
        clear,
        undo,
        redo,
        save,
        accept,
        isEmpty,
        canUndo,
        canRedo,
        isAccepted,
        showAcceptButton,
        acceptButtonLabel,
        maxFiles,
        maxFileSize,
        acceptedFormats,
        disabled,
        onDrawStart,
        onDrawEnd,
        onNotEmpty,
      ]
    )

    return (
      <SignatureContextProvider value={contextValue}>
        <div
          className={cn(
            "flex flex-col w-full rounded-lg border border-border max-w-md",
            disabled && "opacity-50 pointer-events-none",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </SignatureContextProvider>
    )
  }
)

SignatureRoot.displayName = "SignatureRoot"

