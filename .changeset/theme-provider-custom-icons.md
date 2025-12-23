---
"@c4/reactui": minor
---

Add custom icon support for ThemeProvider components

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