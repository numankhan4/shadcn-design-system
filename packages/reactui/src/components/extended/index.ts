/**
 * Extended Components
 * 
 * These components build upon the base shadcn/ui components to provide
 * additional functionality while maintaining compatibility and updatability.
 * 
 * Architecture:
 * - Base components (ui/) remain unchanged for easy shadcn updates
 * - Extended components (extended/) add features on top of base components
 * - Composite components (composite/) combine multiple components for complex use cases
 */

// Button Extensions
export { AsyncButton, type AsyncButtonProps } from "./AsyncButton"
export { ExtendedButton, type ExtendedButtonProps } from "./ExtendedButton"
export { LoadingButton, type LoadingButtonProps } from "./LoadingButton"

// Re-export base components for convenience
export { Button, buttonVariants, type ButtonProps } from "../ui/Button"
