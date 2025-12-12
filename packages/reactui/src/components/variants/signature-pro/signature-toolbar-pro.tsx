"use client"

import * as React from "react"
import { useSignatureContext } from "./signature-context-pro"
import { Trash2, Undo2, Download, Palette, Redo2, Check, ChevronDown } from "@c4/shad-icons"
import { Button } from "@c4/reactui"
import { Input } from "@c4/reactui"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@c4/reactui"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@c4/reactui"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@c4/reactui"

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * SignatureToolbar component provides configurable action buttons for the signature component.
 * 
 * @example
 * // Full toolbar (default)
 * <SignatureToolbar />
 * 
 * @example
 * // Minimal toolbar - only clear and download
 * <SignatureToolbar 
 *   showColorPicker={false}
 *   showStrokeWidth={false}
 *   showUndo={false}
 *   showRedo={false}
 * />
 * 
 * @example
 * // Read-only mode - download only
 * <SignatureToolbar 
 *   showColorPicker={false}
 *   showStrokeWidth={false}
 *   showUndo={false}
 *   showRedo={false}
 *   showClear={false}
 * />
 */
export interface SignatureToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show color picker */
  showColorPicker?: boolean
  /** Show stroke width selector */
  showStrokeWidth?: boolean
  /** Show undo button */
  showUndo?: boolean
  /** Show redo button */
  showRedo?: boolean
  /** Show clear button */
  showClear?: boolean
  /** Show download button */
  showDownload?: boolean
  /** Available colors */
  colors?: string[]
  /** Available stroke widths */
  strokeWidths?: number[]
  /** Container background className */
  containerClassName?: string
  /** Button variant */
  buttonVariant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link"
  /** Button size */
  buttonSize?: "default" | "sm" | "lg" | "icon"
  /** Button className */
  buttonClassName?: string
  /** Icon className */
  iconClassName?: string
  /** Accept button variant */
  acceptButtonVariant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link"
  /** Accept button className */
  acceptButtonClassName?: string
}

export const SignatureToolbar = React.forwardRef<HTMLDivElement, SignatureToolbarProps>(
  (
    {
      showColorPicker = true,
      showStrokeWidth = true,
      showUndo = true,
      showRedo = true,
      showClear = true,
      showDownload = true,
      colors = ["#000000", "#1F2937", "#3B82F6", "#EF4444", "#10B981"],
      strokeWidths = [1, 2, 3, 4, 6],
      className,
      containerClassName,
      buttonVariant = "outline",
      buttonSize = "sm",
      buttonClassName,
      iconClassName,
      acceptButtonVariant = "default",
      acceptButtonClassName,
      ...props
    },
    ref
  ) => {
    const {
      mode,
      strokeColor,
      strokeWidth,
      updateAllStrokesColor,
      updateAllStrokesWidth,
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
      disabled,
    } = useSignatureContext()

    // Call functions directly to get current state (don't memoize the result)
    const isCanvasEmpty = isEmpty()
    const canUndoAction = canUndo()
    const canRedoAction = canRedo()

    // Memoize color change handler - applies to all strokes
    const handleColorChange = React.useCallback((color: string) => {
      updateAllStrokesColor(color)
    }, [updateAllStrokesColor])

    // Memoize stroke width change handler - applies to all strokes
    const handleStrokeWidthChange = React.useCallback((width: string) => {
      updateAllStrokesWidth(Number(width))
    }, [updateAllStrokesWidth])

    // Memoize hex color validation and change
    const handleHexColorChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      if (/^#[0-9A-Fa-f]{0,6}$/.test(value) || value === '') {
        handleColorChange(value)
      }
    }, [handleColorChange])

    const handleDownload = React.useCallback(async (format: 'png' | 'jpg' | 'svg') => {
      const dataUrl = await save()
      if (!dataUrl) return

      let downloadUrl = dataUrl
      let extension = format

      // Convert to JPEG if requested
      if (format === 'jpg') {
        // Create a temporary canvas to convert PNG to JPEG
        const img = new Image()
        img.src = dataUrl
        await new Promise((resolve) => {
          img.onload = resolve
        })

        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        
        if (ctx) {
          // Fill white background for JPEG (since JPEG doesn't support transparency)
          ctx.fillStyle = '#FFFFFF'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0)
          downloadUrl = canvas.toDataURL('image/jpeg', 0.95)
        }
      } else if (format === 'svg') {
        // For SVG, we need to convert the canvas to SVG
        // This is a basic implementation - for production, consider using a library
        const img = new Image()
        img.src = dataUrl
        await new Promise((resolve) => {
          img.onload = resolve
        })

        const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${img.width}" height="${img.height}">
  <image width="${img.width}" height="${img.height}" xlink:href="${dataUrl}"/>
</svg>`
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' })
        downloadUrl = URL.createObjectURL(blob)
      }

      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `signature-${Date.now()}.${extension}`
      link.click()

      // Clean up blob URL if created
      if (format === 'svg') {
        URL.revokeObjectURL(downloadUrl)
      }
    }, [save])

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-t border-border",
          mode === "draw" ? "px-4 py-3" : "p-0 h-0 overflow-hidden border-t-0",
          containerClassName,
          className
        )}
        {...props}
      >
        {/* Left side - Drawing tools (only for draw mode) */}
        <div className="flex flex-wrap items-center gap-2">
          {mode === "draw" && (
            <>
               {/* Stroke Width */}
              {showStrokeWidth && (
                <div className="flex items-center gap-2" role="group" aria-label="Stroke width selection">
                  <Select
                    value={strokeWidth.toString()}
                    onValueChange={handleStrokeWidthChange}
                    disabled={disabled}
                  >
                    <SelectTrigger 
                      className="bg-background dark:bg-background cursor-pointer hover:bg-background dark:hover:bg-background hover:text-foreground max-w-xs px-2.5 py-0.5 text-xs text-foreground" 
                      aria-label="Select stroke width" 
                      style={{height: 32}}
                    >
                      <SelectValue>
                        Size
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {strokeWidths.map((width) => (
                        <SelectItem key={width} value={width.toString()} className="cursor-pointer">
                          {width}px
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {/* Color Picker */}
              {showColorPicker && (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant={buttonVariant}
                      disabled={disabled}
                      className={cn("gap-2 rounded-md cursor-pointer bg-background dark:bg-background hover:bg-background dark:hover:bg-background hover:text-foreground max-w-xs px-2.5 py-0.5 text-xs text-foreground h-7", buttonClassName)}
                      aria-label="Select color"
                    >
                      Color
                      <ChevronDown className="w-4 h-4 text-muted-foreground opacity-50" strokeWidth={1.5}/>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64" align="start">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Pick a color
                        </label>
                        <Input
                          type="color"
                          value={strokeColor}
                          onChange={(e) => handleColorChange(e.target.value)}
                          className="h-12 cursor-pointer"
                          disabled={disabled}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Quick colors
                        </label>
                        <div className="grid grid-cols-6 gap-2">
                          {colors.map((color) => (
                            <Button
                              key={color}
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => handleColorChange(color)}
                              disabled={disabled}
                              aria-label={`Select color ${color}`}
                              className={cn(
                                "w-full h-8 p-0 cursor-pointer hover:opacity-90",
                                strokeColor === color && "ring-2 ring-primary ring-offset-1"
                              )}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Hex color
                        </label>
                        <Input
                          type="text"
                          value={strokeColor}
                          onChange={handleHexColorChange}
                          placeholder="#000000"
                          disabled={disabled}
                          className="font-mono"
                        />
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              )}

             
            </>
          )}
        </div>


        {/* Right side - Action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {mode === "draw" && (
            <>
              {showUndo && (
                <Button
                  type="button"
                  variant={buttonVariant}
                  onClick={undo}
                  disabled={disabled || !canUndoAction}
                  aria-label="Undo last stroke"
                  title="Undo (Ctrl+Z)"
                  className={cn("cursor-pointer h-7 w-7 px-2 py-1 text-xs", buttonClassName)}
                >
                  <Undo2 className={cn("w-4 h-4", iconClassName)} />
                </Button>
              )}
              
              {showRedo && (
                <Button
                  type="button"
                  variant={buttonVariant}
                  size={buttonSize}
                  onClick={redo}
                  disabled={disabled || !canRedoAction}
                  aria-label="Redo last stroke"
                  title="Redo (Ctrl+Y)"
                  className={cn("cursor-pointer h-7 w-7 px-2 py-1 text-xs", buttonClassName)}
                >
                  <Redo2 className={cn("w-4 h-4", iconClassName)} />
                </Button>
              )}
            </>
          )}

          {mode === "draw" && showClear && (
            <Button
              type="button"
              variant={buttonVariant}
              size={buttonSize}
              onClick={clear}
              disabled={disabled || isCanvasEmpty}
              aria-label={mode === "draw" ? "Clear canvas" : "Clear uploads"}
              title="Clear"
              className={cn("cursor-pointer h-7 w-7 px-2 py-1 text-xs", buttonClassName)}
            >
              <Trash2 className={cn("w-4 h-4", iconClassName)} />
            </Button>
          )}
          {showAcceptButton && (
            <Button
              type="button"
              variant={isAccepted ? acceptButtonVariant : "outline"}
              size={buttonSize}
              onClick={accept}
              disabled={disabled || isCanvasEmpty || isAccepted}
              aria-label="Accept signature"
              title={isAccepted ? "Signature accepted" : acceptButtonLabel}
              className={cn(
                isAccepted && "bg-green-600 hover:bg-green-700 cursor-pointer",
                acceptButtonClassName,
                "h-7 w-7 px-2 py-1 text-xs"
              )}
            >
              <Check className={cn("w-4 h-4 mr-1", iconClassName)} />
              {isAccepted ? "Accepted" : acceptButtonLabel}
            </Button>
          )}

          {mode === "draw" && showDownload && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant={buttonVariant}
                  size={buttonSize}
                  disabled={disabled || isCanvasEmpty}
                  aria-label="Download signature"
                  title="Download"
                  className={cn("cursor-pointer h-7 w-7 px-2 py-1 text-xs", buttonClassName)}
                >
                  <Download className={cn("w-4 h-4", iconClassName)} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="cursor-pointer" onClick={() => handleDownload('png')}>
                  Download as PNG
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer" onClick={() => handleDownload('jpg')}>
                  Download as JPG
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer" onClick={() => handleDownload('svg')}>
                  Download as SVG
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    )
  }
)

SignatureToolbar.displayName = "SignatureToolbar"