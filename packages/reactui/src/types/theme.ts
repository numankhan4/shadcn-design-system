export type ThemeStyleProps = {
  background: string
  foreground: string
  card: string
  'card-foreground': string
  popover: string
  'popover-foreground': string
  primary: string
  'primary-alt'?: string
  'primary-foreground': string
  secondary: string
  'secondary-foreground': string
  muted: string
  'muted-foreground': string
  accent: string
  'accent-foreground': string
  destructive: string
  'destructive-alt'?: string
  'destructive-foreground'?: string
  'info'?: string
  'info-alt'?: string
  'info-foreground'?: string
  'success'?: string
  'success-alt'?: string
  'success-foreground'?: string
  'warning'?: string
  'warning-alt'?: string
  'warning-foreground'?: string
  'theme-purple'?: string
  border: string
  input: string
  ring: string
  'chart-1': string
  'chart-2': string
  'chart-3': string
  'chart-4': string
  'chart-5': string
  sidebar: string
  'sidebar-foreground': string
  'sidebar-primary': string
  'sidebar-primary-foreground': string
  'sidebar-accent': string
  'sidebar-accent-foreground': string
  'sidebar-border': string
  'sidebar-ring': string
  'font-sans'?: string
  'font-serif'?: string
  'font-mono'?: string
  radius?: string
  'shadow-color'?: string
  'shadow-opacity'?: string
  'shadow-blur'?: string
  'shadow-spread'?: string
  'shadow-offset-x'?: string
  'shadow-offset-y'?: string
  'letter-spacing'?: string
  spacing?: string
  'custom-input'?: string
  'custom-border-alt'?: string
  'custom-primary-light-gradient'?: string
  'custom-transparent'?: string
  'custom-backdrop-overlay'?: string
  'custom-shadow'?: string
  'custom-background-input-30'?: string
  'custom-alpha-50'?: string
  'font-size-h1'?: string
  'font-size-h2'?: string
  'font-size-h3'?: string
  'font-size-h4'?: string
  'font-size-paragraph'?: string
  'font-size-blockquote'?: string
  'font-size-list'?: string
  'font-size-inline-code'?: string
  'font-size-lead'?: string
  'font-size-large'?: string
  'font-size-small'?: string
  'font-size-muted'?: string
}

export type ThemeMetadata = {
  badge?: string
}

export type ThemeStyles = {
  light: ThemeStyleProps
  dark: Partial<ThemeStyleProps>
  css?: Record<string, Record<string, string>>
  meta?: ThemeMetadata
}

export type ThemeEditorState = {
  styles: ThemeStyles
}

export type ThemePreset = {
  light?: Partial<ThemeStyleProps>
  dark?: Partial<ThemeStyleProps>
  css?: Record<string, Record<string, string>>
  meta?: ThemeMetadata
}
