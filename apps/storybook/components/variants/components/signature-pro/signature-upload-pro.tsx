"use client"

import * as React from "react"
import { useSignatureContext, SignatureFile } from "./signature-context-pro"
import { UploadIcon, ImageIcon, X, ZoomIn } from "@c4/shad-icons"
import { Button } from "@c4/reactui"
import { useFileUpload, formatBytes } from "@c4/reactui"

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface SignatureUploadProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Upload area width */
  width?: number
  /** Upload area height */
  height?: number
  /** Make the upload area responsive */
  responsive?: boolean
  /** Maintain aspect ratio when responsive */
  maintainAspectRatio?: boolean
  /** Container background className */
  containerClassName?: string
  /** Dropzone border className */
  dropzoneClassName?: string
  /** Dropzone text */
  dropzoneText?: string
  /** Upload button variant */
  uploadButtonVariant?: "default" | "outline" | "ghost"
  /** Upload button className */
  uploadButtonClassName?: string
}

export const SignatureUpload = React.forwardRef<HTMLDivElement, SignatureUploadProps>(
  ({ 
    width = 480, 
    height = 302,
    responsive = true,
    maintainAspectRatio = true,
    className,
    containerClassName,
    dropzoneClassName,
    dropzoneText = "Drag and drop your signature image here, or click to browse",
    uploadButtonVariant = "outline",
    uploadButtonClassName,
    ...props 
  }, ref) => {
    const {
      mode,
      uploadedFiles,
      setUploadedFiles,
      setSignature,
      maxFiles,
      maxFileSize,
      acceptedFormats,
      disabled,
    } = useSignatureContext()

    // Use the file upload hook
    const [uploadState, uploadActions] = useFileUpload({
      maxFiles: maxFiles,
      maxSize: maxFileSize,
      accept: acceptedFormats.join(','),
      multiple: maxFiles > 1,
      onFilesAdded: (addedFiles) => {
        // Convert to signature file format and update context
        const signatureFiles: SignatureFile[] = addedFiles.map(f => ({
          file: f.file as File,
          preview: f.preview || '',
          size: f.file.size,
        }))
        
        // Update context with new files
        setUploadedFiles([...uploadedFiles, ...signatureFiles])
        
        // Set the first file as signature
        if (signatureFiles.length > 0) {
          setSignature(signatureFiles[0].file)
        }
      },
      onFilesChange: (files) => {
        // Sync with context when files change (e.g., removal)
        const signatureFiles: SignatureFile[] = files.map(f => ({
          file: f.file as File,
          preview: f.preview || '',
          size: f.file.size,
        }))
        setUploadedFiles(signatureFiles)
        
        // Update signature value
        if (signatureFiles.length > 0) {
          setSignature(signatureFiles[0].file)
        } else {
          setSignature(null)
        }
      },
    })

    const removeFile = (id: string) => {
      uploadActions.removeFile(id)
    }

    const clearAll = () => {
      uploadActions.clearFiles()
    }

    const totalSize = uploadState.files.reduce((sum, file) => sum + file.file.size, 0)

    // Calculate responsive dimensions
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [dimensions, setDimensions] = React.useState({ width, height })
    const [isMobile, setIsMobile] = React.useState(false)

    React.useEffect(() => {
      const updateDimensions = () => {
        const container = containerRef.current
        if (!container) return

        const containerWidth = container.clientWidth
        const aspectRatio = width / height
        const isMobileView = window.innerWidth < 640

        setIsMobile(isMobileView)

        // Calculate new dimensions
        let newWidth = width  // Default to original width
        let newHeight = height // Default to original height

        if (responsive) {
          if (isMobileView) {
            // Mobile: scale down to fit container
            newWidth = Math.min(containerWidth - 16, width) // 16px padding on mobile
            newHeight = maintainAspectRatio ? newWidth / aspectRatio : Math.min(newHeight, 250)
          } else {
            // Desktop: use original dimensions
            newWidth = width
            newHeight = height
          }
        }

        setDimensions({ width: newWidth, height: newHeight })
      }

      updateDimensions()

      let resizeTimeout: NodeJS.Timeout
      const debouncedResize = () => {
        clearTimeout(resizeTimeout)
        resizeTimeout = setTimeout(updateDimensions, 150)
      }

      window.addEventListener('resize', debouncedResize)
      return () => {
        window.removeEventListener('resize', debouncedResize)
        clearTimeout(resizeTimeout)
      }
    }, [responsive, width, height, maintainAspectRatio])

    return (
      <div
        id="signature-upload-panel"
        role="tabpanel"
        aria-labelledby="signature-upload-tab"
        ref={ref}
        className={cn(
          responsive ? "p-4 space-y-4 bg-secondary dark:bg-secondary/10" : "p-6 space-y-4 bg-secondary dark:bg-transparent",
          mode !== "upload" && "hidden",
          containerClassName,
          className
        )}
        {...props}
      >
        {/* Upload Area */}
        <div 
          ref={containerRef}
          className={cn(
            "flex items-center justify-center",
            responsive && "w-full"
          )}
        >
          <div
            onDragEnter={uploadActions.handleDragEnter}
            onDragLeave={uploadActions.handleDragLeave}
            onDragOver={uploadActions.handleDragOver}
            onDrop={uploadActions.handleDrop}
            className={cn(
              "relative rounded-lg text-center transition-colors bg-card border border-dashed flex items-center justify-center",
              uploadState.isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50",
              disabled && "opacity-50 cursor-not-allowed",
              dropzoneClassName
            )}
            style={{ 
              width: responsive ? '100%' : dimensions.width,
              height: isMobile ? 'auto' : dimensions.height,
              minHeight: isMobile ? 'auto' : dimensions.height,
              padding: dimensions.height < 250 ? '1rem' : '1.5rem',
            }}
          >
            <input
              {...uploadActions.getInputProps({
                disabled: disabled,
                'aria-label': 'Upload signature files',
              })}
              className="sr-only"
            />

          <div className={cn(
            "flex flex-col items-center w-full",
            dimensions.height < 250 ? "gap-2" : "gap-4"
          )}>
            <div className={cn(
              "rounded-full bg-secondary flex items-center justify-center shrink-0",
              dimensions.height < 250 ? "w-10 h-10" : "w-16 h-16"
            )}>
              <ImageIcon className={cn(
                "text-muted-foreground",
                dimensions.height < 250 ? "w-4 h-4" : "w-5 h-5 sm:w-6 sm:h-6"
              )} />
            </div>

            <div className={cn(
              "w-full px-2",
              dimensions.height < 250 ? "space-y-1" : "space-y-1 sm:space-y-2"
            )}>
              <h3 className={cn(
                "font-semibold bg-transparent!",
                dimensions.height < 250 ? "text-sm mb-1" : "text-base mb-1.5"
              )}>Upload signature</h3>
              <p className={cn(
                "text-muted-foreground font-normal bg-transparent!",
                dimensions.height < 250 ? "text-xs mb-1" : "text-sm mb-1.5"
              )}>
                {dropzoneText}
              </p>
              <p className="text-xs text-muted-foreground font-normal bg-transparent!">
                {acceptedFormats.map(f => f.split("/")[1].toUpperCase()).join(", ")} up to{" "}
                {formatBytes(maxFileSize)} each (max {maxFiles} files)
              </p>
            </div>

            <Button
              type="button"
              variant="default"
              size={dimensions.height < 250 ? "sm" : "sm"}
              onClick={uploadActions.openFileDialog}
              disabled={disabled}
              className={cn(
                "bg-primary text-primary-foreground dark:bg-primary dark:text-primary-foreground cursor-pointer hover:bg-primary/90 hover:border-primary/90 hover:text-primary-foreground shrink-0",
                dimensions.height < 250 ? "h-8 px-3 py-1.5 text-xs" : "h-9 px-4 py-2",
                uploadButtonClassName
              )}
            >
              <UploadIcon className={cn(
                dimensions.height < 250 ? "w-3 h-3" : "w-4 h-4"
              )} strokeWidth={2} />
              Select Images
            </Button>
          </div>

          {uploadState.errors.length > 0 && (
            <div
              role="alert"
              className="mt-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md space-y-1"
            >
              {uploadState.errors.map((error, index) => (
                <p key={index}>{error}</p>
              ))}
            </div>
          )}
        </div>
        </div>

        {/* Uploaded Files */}
        {uploadState.files.length > 0 && (
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <h4 className="text-sm font-semibold">
                Signature Image{" "}
                <span className="text-muted-foreground font-normal ml-2 text-xs">
                  Total: {formatBytes(totalSize)}
                </span>
              </h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="cursor-pointer px-2 py-1.5 text-xs font-medium border-0"
                onClick={clearAll}
                disabled={disabled}
              >
                Clear all
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
              {uploadState.files.map((fileItem) => (
                <div
                  key={fileItem.id}
                  className="relative group rounded-lg border-3 border-[#cccccc99] overflow-hidden bg-muted"
                >
                  <img
                    src={fileItem.preview}
                    alt={`Signature ${fileItem.file.name}`}
                    className="w-full h-24 object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 "> 
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      onClick={() => window.open(fileItem.preview, "_blank")}
                      className="rounded-full mb-6 cursor-pointer"
                      aria-label={`Preview ${fileItem.file.name}`}
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      onClick={() => removeFile(fileItem.id)}
                      disabled={disabled}
                      className="rounded-full mb-6 cursor-pointer"
                      aria-label={`Remove ${fileItem.file.name}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="p-2 bg-black/80 text-white">
                    <p className="text-xs font-medium truncate">{fileItem.file.name}</p>
                    <p className="text-xs text-gray-300">{formatBytes(fileItem.file.size)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }
)

SignatureUpload.displayName = "SignatureUpload"

