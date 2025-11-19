// Type Imports
import type { ThemeStyles } from '@c4/design-tokens/theme'
import { defaultLightThemeStyles, defaultDarkThemeStyles } from '@c4/design-tokens/theme.ts'


export const DEFAULT_FONT_SANS =
  'Inter, ui-sans-serif, system-ui, sans-serif'

export const DEFAULT_FONT_SERIF =
  'Inter, ui-serif, Georgia, serif'

export const DEFAULT_FONT_MONO =
  'Inter, ui-monospace, monospace'


// Default theme state
export const defaultThemeState: ThemeStyles = {
  light: {...defaultLightThemeStyles,spacing: '0.25rem'},
  dark: {...defaultDarkThemeStyles,spacing: '0.25rem'}
}
export {defaultLightThemeStyles, defaultDarkThemeStyles}
