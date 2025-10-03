# 🏗️ Design System Architecture

## Folder Structure

```
packages/react-components/src/
├── components/
│   ├── ui/                     # 🔒 Pure shadcn/ui components
│   │   ├── Button.tsx         #     Keep unchanged for CLI updates
│   │   ├── Input.tsx          #     Base components only
│   │   └── ...                #     No stories here
│   ├── extended/               # 🔧 Enhanced versions
│   │   ├── ExtendedButton.tsx #     Built on top of ui/
│   │   ├── LoadingButton.tsx  #     Add functionality
│   │   └── AsyncButton.tsx    #     Maintain compatibility
│   ├── composite/              # 🎨 Complex business components
│   │   ├── DataTable.tsx      #     Combine multiple components
│   │   ├── FormBuilder.tsx    #     Business logic
│   │   └── Dashboard.tsx      #     Complete features
│   └── index.ts               # Main exports
├── stories/                   # 📚 All Storybook stories
│   ├── ui/                    #     Stories for base components
│   ├── extended/              #     Stories for enhanced components
│   ├── composite/             #     Stories for complex components
│   └── examples/              #     Usage patterns & comparisons
├── hooks/                     # 🎣 Reusable hooks
├── utils/                     # 🛠️ Utility functions
├── lib/                       # 📦 Core libraries (themes, etc.)
└── types/                     # 📝 TypeScript definitions
```

## Component Categories

### 🔒 UI Components (shadcn/ui)
- **Purpose**: Foundation components from shadcn/ui
- **Rule**: Keep unchanged for easy CLI updates
- **Examples**: Button, Input, Card, Dialog
- **Stories**: Located in `stories/ui/`

### 🔧 Extended Components
- **Purpose**: Enhanced versions with additional features
- **Rule**: Build on top of ui/ components
- **Examples**: LoadingButton, ExtendedButton, AsyncButton
- **Stories**: Located in `stories/extended/`

### 🎨 Composite Components
- **Purpose**: Complex components combining multiple base/extended components
- **Rule**: Business logic and complete features
- **Examples**: DataTable, FormBuilder, Dashboard
- **Stories**: Located in `stories/composite/`

## Benefits

### ✅ Easy Updates
- shadcn CLI updates only affect `ui/` folder
- Extended components remain compatible
- Clear separation of concerns

### ✅ Maintainable
- Logical organization
- Stories grouped by component type
- Clear upgrade path

### ✅ Extensible
- Add new extended components easily
- Compose complex components from simpler ones
- Reuse patterns across the system

### ✅ Discoverable
- Storybook organized by architecture
- Examples show usage patterns
- Clear documentation

## Migration Path

When shadcn adds new features:
1. Update the base `ui/` component via CLI
2. Extended components automatically inherit updates
3. Add extended features in `extended/` if needed
4. Update stories to showcase new capabilities