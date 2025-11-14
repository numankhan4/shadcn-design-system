"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useSignatureContext, SignatureFile } from "./signature-context"
import { Upload, Image, X, ZoomIn } from "@c4/shad-icons"
import { Button } from "../../ui/Button"
import { useFileUpload, formatBytes } from "../../../hooks/use-file-upload"

export interface SignatureUploadProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Upload area width */
  width?: number
  /** Upload area height */
  height?: number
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
    width = 560, 
    height = 300, 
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

    return (
      <div
        id="signature-upload-panel"
        role="tabpanel"
        aria-labelledby="signature-upload-tab"
        ref={ref}
        className={cn(
          "p-6 space-y-4 bg-secondary",
          mode !== "upload" && "hidden",
          containerClassName,
          className
        )}
        {...props}
      >
        {/* Upload Area */}
        <div className="flex items-center justify-center">
          <div
            onDragEnter={uploadActions.handleDragEnter}
            onDragLeave={uploadActions.handleDragLeave}
            onDragOver={uploadActions.handleDragOver}
            onDrop={uploadActions.handleDrop}
            className={cn(
              "relative rounded-lg p-8 text-center transition-colors bg-white",
              uploadState.isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50",
              disabled && "opacity-50 cursor-not-allowed",
              dropzoneClassName
            )}
            style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <input
              {...uploadActions.getInputProps({
                disabled: disabled,
                'aria-label': 'Upload signature files',
              })}
              className="sr-only"
            />

          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <Image className="w-6 h-6 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold">Upload signature</h3>
              <p className="text-sm text-muted-foreground">
                {dropzoneText}
              </p>
              <p className="text-xs text-muted-foreground">
                {acceptedFormats.map(f => f.split("/")[1].toUpperCase()).join(", ")} up to{" "}
                {formatBytes(maxFileSize)} each (max {maxFiles} files)
              </p>
            </div>

            <Button
              type="button"
              variant={uploadButtonVariant}
              onClick={uploadActions.openFileDialog}
              disabled={disabled}
              className={cn("mt-2", uploadButtonClassName)}
            >
              <Upload className="w-4 h-4 mr-2" />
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
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">
                Signature Image{" "}
                <span className="text-muted-foreground font-normal">
                  Total: {formatBytes(totalSize)}
                </span>
              </h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearAll}
                disabled={disabled}
              >
                Clear all
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {uploadState.files.map((fileItem) => (
                <div
                  key={fileItem.id}
                  className="relative group rounded-lg border border-border overflow-hidden bg-muted"
                >
                  <img
                    src={fileItem.preview}
                    alt={`Signature ${fileItem.file.name}`}
                    className="w-full h-32 object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      onClick={() => window.open(fileItem.preview, "_blank")}
                      className="rounded-full"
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
                      className="rounded-full"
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