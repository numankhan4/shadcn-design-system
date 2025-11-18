"use client"

import * as React from "react"

export type SignatureMode = "draw" | "upload"
export type SignatureValue = string | File | null

export interface SignatureFile {
  file: File
  preview: string
  size: number
}

interface SignatureContextType {
  // Mode management
  mode: SignatureMode
  setMode: (mode: SignatureMode) => void
  
  // Drawing state
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  isDrawing: boolean
  setIsDrawing: (drawing: boolean) => void
  strokeColor: string
  setStrokeColor: (color: string) => void
  strokeWidth: number
  setStrokeWidth: (width: number) => void
  
  // Signature data
  signature: SignatureValue
  setSignature: (value: SignatureValue) => void
  
  // Upload state
  uploadedFiles: SignatureFile[]
  setUploadedFiles: (files: SignatureFile[]) => void
  
  // History management
  saveToHistory: () => void
  
  // Actions
  clear: () => void
  undo: () => void
  redo: () => void
  save: () => Promise<string | null>
  accept: () => Promise<string | null>
  isEmpty: () => boolean
  canUndo: () => boolean
  canRedo: () => boolean
  isAccepted: boolean
  showAcceptButton: boolean
  acceptButtonLabel: string
  
  // Configuration
  maxFiles: number
  maxFileSize: number
  acceptedFormats: string[]
  disabled: boolean
  
  // Callbacks
  onDrawStart?: () => void
  onDrawEnd?: () => void
  onNotEmpty?: () => void
}

export const SignatureContext = React.createContext<SignatureContextType | undefined>(undefined)

export const SignatureContextProvider = SignatureContext.Provider

export const useSignatureContext = () => {
  const context = React.useContext(SignatureContext)
  if (!context) {
    throw new Error("useSignatureContext must be used within SignatureRoot")
  }
  return context
}