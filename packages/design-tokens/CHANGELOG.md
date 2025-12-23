# @c4/design-tokens

## 1.1.0

### Minor Changes

- Add custom icon support for ThemeProvider components

  Added support for users to provide their own custom icons for light and dark themes in the ThemeProvider system. Users can now pass custom icon components via props to customize the theme switcher appearance.

  **New Props:**
  - `lightIcon` - Custom icon for light theme
  - `darkIcon` - Custom icon for dark theme
  - `highContrastIcon` - Custom icon for high contrast theme
  - `highContrastDarkIcon` - Custom icon for high contrast dark theme
  - `systemIcon` - Custom icon for system theme

  **Updated Components:**
  - `ThemeToggleButton` - Now accepts custom icon props
  - `ThemeSwitcher` - Forwards custom icon props to ThemeToggleButton

## 1.0.0

### Major Changes

- Add 1511 new Lucide icons to shad-icons library
  - New tokens are defined for accessibility and AAA color compliance
  - Updated color values against some colors.
  - Some colors variables are renamed.
  - light, dark,high-contrast, and high-contrast-dark themes are updated with new color values.
  - sidebar color variables are updated and fixed.

## 0.1.0

### Major Changes

### 🎉 First Beta Release

#### 🎯 Design System Features

**Design Tokens System**

- Tailwind CSS v4 integration
- Theme tokens that are align with Figma exported json and tailwind variables.
- Multiple brand theme support
- Type-safe with full TypeScript definitions

**Theming System**

- Multi-theme support with system, light, dark, high contrast, high-contrast dark variants
- CSS Custom Properties for runtime theme switching
- Theme components: ThemeProvider, ThemeSwitcher, ThemeSelect, ThemeToggleButton
- React hook: useIsDarkMode, useIsLightMode, useIsHighContrast, useSystemTheme, useThemeClass, useThemeMounted
- Automatic localStorage persistence
- Figma exported colors tokens updated.
