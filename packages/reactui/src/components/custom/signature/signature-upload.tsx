"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useSignatureContext, SignatureFile } from "./signature-context"
import { Upload, Image, X, ZoomIn } from "lucide-react"
import { Button } from "../../ui/Button"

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

    const fileInputRef = React.useRef<HTMLInputElement>(null)
    const [dragActive, setDragActive] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    const formatFileSize = (bytes: number): string => {
      if (bytes === 0) return "0 Bytes"
      const k = 1024
      const sizes = ["Bytes", "KB", "MB"]
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + sizes[i]
    }

    const validateFile = (file: File): string | null => {
      if (!acceptedFormats.includes(file.type)) {
        return `Invalid file type. Accepted formats: ${acceptedFormats.join(", ")}`
      }
      if (file.size > maxFileSize) {
        return `File too large. Maximum size: ${formatFileSize(maxFileSize)}`
      }
      return null
    }

    const processFiles = (files: FileList | null) => {
      if (!files) return

      const fileArray = Array.from(files)
      const remainingSlots = maxFiles - uploadedFiles.length

      if (fileArray.length > remainingSlots) {
        setError(`Maximum ${maxFiles} files allowed`)
        return
      }

      const newFiles: SignatureFile[] = []

      fileArray.forEach((file) => {
        const validationError = validateFile(file)
        if (validationError) {
          setError(validationError)
          return
        }

        const preview = URL.createObjectURL(file)
        newFiles.push({
          file,
          preview,
          size: file.size,
        })
      })

      if (newFiles.length > 0) {
        setUploadedFiles([...uploadedFiles, ...newFiles])
        setSignature(newFiles[0].file)
        setError(null)
      }
    }

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true)
      } else if (e.type === "dragleave") {
        setDragActive(false)
      }
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)

      if (e.dataTransfer.files) {
        processFiles(e.dataTransfer.files)
      }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      e.preventDefault()
      if (e.target.files) {
        processFiles(e.target.files)
      }
    }

    const removeFile = (index: number) => {
      const newFiles = uploadedFiles.filter((_, i) => i !== index)
      URL.revokeObjectURL(uploadedFiles[index].preview)
      setUploadedFiles(newFiles)
      if (newFiles.length === 0) {
        setSignature(null)
      }
    }

    const clearAll = () => {
      uploadedFiles.forEach((file) => URL.revokeObjectURL(file.preview))
      setUploadedFiles([])
      setSignature(null)
      setError(null)
    }

    // Cleanup on unmount
    React.useEffect(() => {
      return () => {
        uploadedFiles.forEach((file) => URL.revokeObjectURL(file.preview))
      }
    }, [uploadedFiles])

    const totalSize = uploadedFiles.reduce((sum, file) => sum + file.size, 0)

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
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={cn(
              "relative rounded-lg p-8 text-center transition-colors bg-white",
              dragActive
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50",
              disabled && "opacity-50 cursor-not-allowed",
              dropzoneClassName
            )}
            style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple={maxFiles > 1}
              accept={acceptedFormats.join(",")}
              onChange={handleChange}
              disabled={disabled}
              className="sr-only"
              aria-label="Upload signature files"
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
                {formatFileSize(maxFileSize)} each (max {maxFiles} files)
              </p>
            </div>

            <Button
              type="button"
              variant={uploadButtonVariant}
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className={cn("mt-2", uploadButtonClassName)}
            >
              <Upload className="w-4 h-4 mr-2" />
              Select Images
            </Button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md"
            >
              {error}
            </div>
          )}
        </div>
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">
                Signature Image{" "}
                <span className="text-muted-foreground font-normal">
                  Total: {formatFileSize(totalSize)}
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
              {uploadedFiles.map((file, index) => (
                <div
                  key={index}
                  className="relative group rounded-lg border border-border overflow-hidden bg-muted"
                >
                  <img
                    src={file.preview}
                    alt={`Signature ${index + 1}`}
                    className="w-full h-32 object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      onClick={() => window.open(file.preview, "_blank")}
                      className="rounded-full"
                      aria-label={`Preview ${file.file.name}`}
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      onClick={() => removeFile(index)}
                      disabled={disabled}
                      className="rounded-full"
                      aria-label={`Remove ${file.file.name}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="p-2 bg-black/80 text-white">
                    <p className="text-xs font-medium truncate">{file.file.name}</p>
                    <p className="text-xs text-gray-300">{formatFileSize(file.size)}</p>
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