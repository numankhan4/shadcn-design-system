/**
 * Design System Stories Index
 * 
 * Organized story structure for maintainable component documentation
 */

export * from "lucide-react";
import("react-phone-number-input");

// This file serves as documentation for the story organization
// Stories are automatically discovered by Storybook

/*
📁 Story Organization:

stories/
├── ui/                    # Base shadcn/ui component stories
│   ├── Button.stories.tsx
│   ├── Input.stories.tsx
│   └── ...
├── extended/              # Enhanced component stories  
│   ├── ExtendedButton.stories.tsx
│   ├── LoadingButton.stories.tsx
│   ├── AsyncButton.stories.tsx
│   └── ...
├── composite/             # Complex component stories
│   ├── DataTable.stories.tsx
│   ├── FormBuilder.stories.tsx
│   └── ...
└── examples/              # Usage patterns and best practices
    ├── ButtonExamples.stories.tsx
    ├── FormPatterns.stories.tsx
    └── ...

🎯 Story Categories:

• UI Components: Pure shadcn/ui components (no modifications)
• Extended Components: Enhanced versions with additional features
• Composite Components: Complex business logic components
• Examples: Usage patterns, comparisons, and best practices

📖 Naming Convention:

• UI: "UI Components/ComponentName"
• Extended: "Extended Components/ComponentName" 
• Composite: "Composite Components/ComponentName"
• Examples: "Examples/Pattern Name"

This structure ensures:
✅ Easy maintenance when updating shadcn/ui
✅ Clear separation of component types
✅ Discoverable documentation
✅ Scalable organization
*/