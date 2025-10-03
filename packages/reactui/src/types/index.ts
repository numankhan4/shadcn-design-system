/**
 * Design System TypeScript Definitions
 * 
 * Shared types and interfaces for the component library
 */

// Component State Types
export type ComponentState = 'idle' | 'loading' | 'success' | 'error'

export type ComponentSize = 'sm' | 'default' | 'lg'

export type ComponentVariant = 
  | 'default' 
  | 'destructive' 
  | 'outline' 
  | 'secondary' 
  | 'ghost' 
  | 'link'

// Icon and Loading Types
export type IconPosition = 'left' | 'right'

export interface LoadingConfig {
  text?: string
  icon?: React.ReactNode
  position?: IconPosition
}

export interface SuccessConfig {
  text?: string
  icon?: React.ReactNode
  duration?: number
}

export interface ErrorConfig {
  text?: string
  duration?: number
}

// Async Operation Types
export type AsyncOperation<T = void> = () => Promise<T>

export interface AsyncOperationConfig {
  timeout?: number
  retries?: number
  onSuccess?: () => void
  onError?: (error: Error) => void
  onTimeout?: () => void
}

// Theme Types
export interface ThemeColors {
  primary: string
  secondary: string
  accent: string
  destructive: string
  muted: string
  background: string
  foreground: string
}

export interface ComponentTheme {
  colors: ThemeColors
  borderRadius: string
  fontFamily: string
}

// Utility Types
export type WithChildren<T = {}> = T & {
  children?: React.ReactNode
}

export type WithClassName<T = {}> = T & {
  className?: string
}

export type WithTestId<T = {}> = T & {
  'data-testid'?: string
}

// Base Component Props
export interface BaseComponentProps 
  extends WithChildren, WithClassName, WithTestId {
  size?: ComponentSize
  variant?: ComponentVariant
  disabled?: boolean
}

// Event Handler Types
export type ClickHandler = (event: React.MouseEvent<HTMLButtonElement>) => void
export type AsyncClickHandler = () => Promise<void>
export type ChangeHandler<T = string> = (value: T) => void

// Form Types
export interface FormFieldProps extends BaseComponentProps {
  label?: string
  placeholder?: string
  error?: string
  required?: boolean
  name?: string
}

// Export common React types for convenience
export type {
    ButtonHTMLAttributes, ComponentProps,
    HTMLAttributes, InputHTMLAttributes, ReactElement, ReactNode
} from 'react'
