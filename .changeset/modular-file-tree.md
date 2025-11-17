---
"@c4/reactui": minor
---

**New Component: FileTree**

Added a modular, composable FileTree component inspired by Magic UI's design but adapted for shadcn/ui principles and C4 design system standards.

## Features

- **Modular Architecture**: Tree, Folder, and File components that can be composed flexibly
- **Accessibility First**: Full keyboard navigation, screen reader support, and ARIA attributes
- **Selection Management**: Controlled and uncontrolled selection states with callbacks
- **Expansion Control**: Expandable/collapsible folder states with visual indicators
- **Custom Icons**: Support for custom file and folder icons via props
- **Theme Integration**: Automatic theming with CSS variables and Tailwind classes
- **TypeScript Support**: Comprehensive type definitions and JSDoc documentation

## API Components

- **Tree**: Root container managing global state and providing context
- **Folder**: Expandable container with chevron indicators and nesting support
- **File**: Individual selectable items with proper keyboard interaction

## Usage

```tsx
import { File, Folder, Tree } from "@c4/reactui";

<Tree initialSelectedId="file-1" initialExpandedItems={["folder-1"]}>
  <Folder element="src" value="folder-1">
    <File value="file-1">
      <p>component.tsx</p>
    </File>
  </Folder>
</Tree>
```

## Technical Implementation

- Built with shadcn/ui patterns using forwardRef and proper React conventions
- Uses class-variance-authority (CVA) for variant management
- Implements sb-unstyled classes for Storybook compatibility
- Context-based state management for selection and expansion
- Keyboard navigation with Arrow keys, Enter, and Space support
- Responsive design with mobile-first approach