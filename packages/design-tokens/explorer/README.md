# C4 Color Explorer

A beautiful, interactive explorer for browsing and copying design system color variables.

## Features

- **Two Tabs**: Theme Colors and Primitive Colors
- **Theme Variants**: Switch between Light, Dark, High Contrast, and High Contrast Dark themes
- **Search**: Filter colors by variable name or value
- **Lazy Loading**: Load more functionality for better performance
- **One-Click Copy**: Click any color card to copy the variable name
- **Visual Preview**: See color swatches before copying

## Usage

Run the color explorer:

```bash
npm run colors-explorer
```

Then open: **http://localhost:3001**

## Data Sources

- **Theme Colors**: `dist/theme-variables.json`
  - Supports 4 theme variants: light, dark, highContrast, highContrastDark
  - Theme selector dropdown in the controls

- **Primitive Colors**: `dist/primitives.json`
  - Base color palette
  - Neutral, gray, and semantic color scales

## How to Use

1. **Switch Tabs**: Click "Theme Colors" or "Primitive Colors" to switch between tabs
2. **Select Theme** (Theme tab only): Use the dropdown to select a theme variant
3. **Search**: Type in the search box to filter colors
4. **Copy Variable**: Click any color card to copy its variable name (e.g., `--background`)
5. **Load More**: Click "Load More Colors" button to load additional colors (50 at a time)

## UI Design

The explorer follows the same visual design pattern as the Lucide Icon Explorer:
- Blue gradient header (#1434cb)
- Clean, modern card-based layout
- Responsive grid design
- Smooth hover effects
- Toast notifications for copy actions
